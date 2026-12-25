"use strict";

/*
 * CampusConnect Backend Server (Zero External Dependencies)
 * - Serves static frontend files from explicit allowlist
 * - Provides scrypt password auth + HttpOnly SameSite=Strict cookie sessions
 * - Provides CSRF token verification on all state-changing routes
 * - Rate-limits failed login attempts per IP
 * - Persists locations & announcements atomically on disk
 */

const crypto = require("crypto");
const fs = require("fs");
const http = require("http");
const path = require("path");

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "127.0.0.1";
const IS_PROD = process.env.NODE_ENV === "production" || process.env.COOKIE_SECURE === "true";

const PUBLIC_DIR = path.resolve(__dirname, "..", "public");
const DATA_DIR = path.join(__dirname, "data");
const DEFAULT_LOCATIONS_FILE = path.join(__dirname, "default-locations.json");
const LOCATIONS_FILE = path.join(DATA_DIR, "locations.json");
const NOTICES_FILE = path.join(DATA_DIR, "notices.json");
const USERS_FILE = path.join(DATA_DIR, "users.json");

const SESSION_COOKIE_NAME = "cc_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
const MAX_BODY_BYTES = 256 * 1024; // 256 KB
const LOGIN_MAX_FAILS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

const VALID_FLOORS = new Set(["ground", "first"]);
const VALID_CATEGORIES = new Set(["lab", "classroom", "office", "common", "stairs", "other"]);
const VALID_STATUSES = new Set(["available", "occupied", "maintenance"]);
const VALID_DOOR_SIDES = new Set(["north", "south", "west", "east", "center"]);
const ICON_ALLOWLIST = new Set([
    "fa-chalkboard", "fa-chalkboard-user", "fa-flask", "fa-vial", "fa-atom",
    "fa-bolt", "fa-gears", "fa-computer", "fa-laptop-code", "fa-robot",
    "fa-vr-cardboard", "fa-helicopter", "fa-language", "fa-building-user",
    "fa-user-tie", "fa-briefcase", "fa-book", "fa-users", "fa-people-group",
    "fa-box", "fa-door-open", "fa-door-closed", "fa-pencil", "fa-camera",
    "fa-cart-shopping", "fa-microchip", "fa-file-circle-check",
    "fa-person-chalkboard", "fa-stairs", "fa-elevator", "fa-user-shield",
    "fa-location-dot"
]);

// Explicit static file allowlist (prevents exposing server/, .git/, users.json)
const STATIC_FILES = new Map([
    ["/", { file: "index.html", type: "text/html; charset=utf-8" }],
    ["/index.html", { file: "index.html", type: "text/html; charset=utf-8" }],
    ["/style.css", { file: "style.css", type: "text/css; charset=utf-8" }],
    ["/script.js", { file: "script.js", type: "application/javascript; charset=utf-8" }],
    ["/armiet-logo.png", { file: "armiet-logo.png", type: "image/png" }],
    ["/armiet-emblem.png", { file: "armiet-emblem.png", type: "image/png" }]
]);

// In-memory session store & rate limit buckets
const sessions = new Map(); // sessionId -> { username, role, csrfToken, expiresAt }
const loginAttempts = new Map(); // ip -> { count, resetAt }

// --- FILE HELPERS ---
function ensureDataDir() {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readJsonFile(filePath, fallback) {
    if (!fs.existsSync(filePath)) return fallback;
    try {
        return JSON.parse(fs.readFileSync(filePath, "utf8"));
    } catch {
        return fallback;
    }
}

function writeJsonAtomic(filePath, data) {
    ensureDataDir();
    const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2), { encoding: "utf8" });
    fs.renameSync(tmp, filePath);
}

function getDefaultLocations() {
    return readJsonFile(DEFAULT_LOCATIONS_FILE, []);
}

function getLocations() {
    const saved = readJsonFile(LOCATIONS_FILE, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    const defaults = getDefaultLocations();
    writeJsonAtomic(LOCATIONS_FILE, defaults);
    return defaults;
}

function getNotices() {
    const saved = readJsonFile(NOTICES_FILE, null);
    if (Array.isArray(saved)) return saved;
    const initial = [
        {
            id: "notice-1",
            text: "Welcome to ARMIET Smart Campus Navigation. Select any room on Ground Floor (L00) or First Floor (L01) for corridor directions.",
            isActive: true,
            createdAt: "Default"
        }
    ];
    writeJsonAtomic(NOTICES_FILE, initial);
    return initial;
}

function getUsers() {
    const users = readJsonFile(USERS_FILE, []);
    return Array.isArray(users) ? users : [];
}

// --- CRYPTO / PASSWORD / SESSION ---
function verifyPassword(password, storedHash) {
    if (typeof password !== "string" || typeof storedHash !== "string") return false;
    const parts = storedHash.split("$");
    if (parts.length !== 6 || parts[0] !== "scrypt") return false;
    const N = Number(parts[1]);
    const r = Number(parts[2]);
    const p = Number(parts[3]);
    const salt = parts[4];
    const expectedHex = parts[5];
    if (!salt || !expectedHex || !Number.isFinite(N) || !Number.isFinite(r) || !Number.isFinite(p)) return false;

    try {
        const expectedBuf = Buffer.from(expectedHex, "hex");
        const derivedBuf = crypto.scryptSync(password, salt, expectedBuf.length, { N, r, p });
        return expectedBuf.length === derivedBuf.length && crypto.timingSafeEqual(expectedBuf, derivedBuf);
    } catch {
        return false;
    }
}

function parseCookies(req) {
    const out = {};
    const header = req.headers.cookie;
    if (!header) return out;
    for (const part of header.split(";")) {
        const eq = part.indexOf("=");
        if (eq === -1) continue;
        const key = part.slice(0, eq).trim();
        const val = part.slice(eq + 1).trim();
        if (key) out[key] = decodeURIComponent(val);
    }
    return out;
}

function setSessionCookie(res, token, maxAgeSeconds) {
    const attrs = [
        `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
        "HttpOnly",
        "SameSite=Strict",
        "Path=/",
        `Max-Age=${maxAgeSeconds}`
    ];
    if (IS_PROD) attrs.push("Secure");
    res.setHeader("Set-Cookie", attrs.join("; "));
}

function getSession(req) {
    const cookies = parseCookies(req);
    const token = cookies[SESSION_COOKIE_NAME];
    if (!token) return null;
    const session = sessions.get(token);
    if (!session) return null;
    if (Date.now() > session.expiresAt) {
        sessions.delete(token);
        return null;
    }
    // Sliding expiration
    session.expiresAt = Date.now() + SESSION_TTL_MS;
    return { token, ...session };
}

function verifyCsrf(req, session) {
    const header = req.headers["x-csrf-token"];
    if (typeof header !== "string" || !header) return false;
    const a = Buffer.from(header);
    const b = Buffer.from(session.csrfToken);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function checkLoginRateLimit(ip) {
    const now = Date.now();
    const entry = loginAttempts.get(ip);
    if (!entry || now > entry.resetAt) {
        return { allowed: true, retryAfterSec: 0 };
    }
    if (entry.count >= LOGIN_MAX_FAILS) {
        return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
    }
    return { allowed: true, retryAfterSec: 0 };
}

function recordLoginFailure(ip) {
    const now = Date.now();
    const entry = loginAttempts.get(ip);
    if (!entry || now > entry.resetAt) {
        loginAttempts.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
    } else {
        entry.count += 1;
    }
}

function clearLoginFailures(ip) {
    loginAttempts.delete(ip);
}

// Cleanup expired sessions & rate limit entries periodically
setInterval(() => {
    const now = Date.now();
    for (const [k, v] of sessions.entries()) {
        if (now > v.expiresAt) sessions.delete(k);
    }
    for (const [ip, v] of loginAttempts.entries()) {
        if (now > v.resetAt) loginAttempts.delete(ip);
    }
}, 10 * 60 * 1000).unref();

// --- VALIDATION ---
function validateLocationRecord(item) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
        return { valid: false, reason: "Each location entry must be an object." };
    }
    const name = typeof item.name === "string" ? item.name.trim() : "";
    if (name.length < 1 || name.length > 60) {
        return { valid: false, reason: "Location name must be 1–60 characters." };
    }
    if (!VALID_FLOORS.has(item.floor)) {
        return { valid: false, reason: `Invalid floor for "${name}".` };
    }
    const category = VALID_CATEGORIES.has(item.category) ? item.category : "other";
    const status = VALID_STATUSES.has(item.status) ? item.status : "available";
    const doorSide = VALID_DOOR_SIDES.has(item.doorSide) ? item.doorSide : "north";
    const wing = typeof item.wing === "string" && item.wing.trim()
        ? item.wing.trim().slice(0, 40)
        : "North Wing";
    const desc = typeof item.desc === "string" && item.desc.trim()
        ? item.desc.trim().slice(0, 300)
        : `${name} located on ${item.floor === "ground" ? "Ground Floor (L00)" : "First Floor (L01)"}.`;
    const nearestStairs = typeof item.nearestStairs === "string" && item.nearestStairs.trim()
        ? item.nearestStairs.trim().slice(0, 40)
        : (wing.includes("West") ? "West Stairs" : "East Stairs");
    const className = typeof item.className === "string" && /^[a-z0-9-]+$/i.test(item.className.trim())
        ? item.className.trim()
        : name.toLowerCase().replace(/[^a-z0-9]/g, "");
    const icon = typeof item.icon === "string" && ICON_ALLOWLIST.has(item.icon.trim())
        ? item.icon.trim()
        : "fa-location-dot";

    return {
        valid: true,
        location: { name, floor: item.floor, category, className, icon, desc, wing, nearestStairs, doorSide, status }
    };
}

function validateLocationsArray(data) {
    if (!Array.isArray(data) || data.length === 0) {
        return { valid: false, error: "Locations must be a non-empty array." };
    }
    const seen = new Set();
    const cleaned = [];
    for (let i = 0; i < data.length; i++) {
        const res = validateLocationRecord(data[i]);
        if (!res.valid) return { valid: false, error: `Entry #${i + 1}: ${res.reason}` };
        const key = res.location.name.toLowerCase();
        if (seen.has(key)) return { valid: false, error: `Duplicate location name: "${res.location.name}".` };
        seen.add(key);
        cleaned.push(res.location);
    }
    return { valid: true, locations: cleaned };
}

// --- HTTP HELPERS ---
function setSecurityHeaders(res, isApi) {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    if (isApi) {
        res.setHeader("Cache-Control", "no-store");
    }
}

function sendJson(res, status, payload) {
    setSecurityHeaders(res, true);
    const body = JSON.stringify(payload);
    res.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Length": Buffer.byteLength(body)
    });
    res.end(body);
}

function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        let size = 0;
        const chunks = [];
        req.on("data", chunk => {
            size += chunk.length;
            if (size > MAX_BODY_BYTES) {
                reject(Object.assign(new Error("Payload too large"), { status: 413 }));
                req.destroy();
                return;
            }
            chunks.push(chunk);
        });
        req.on("end", () => {
            const raw = Buffer.concat(chunks).toString("utf8").trim();
            if (!raw) return resolve({});
            try {
                resolve(JSON.parse(raw));
            } catch {
                reject(Object.assign(new Error("Invalid JSON body"), { status: 400 }));
            }
        });
        req.on("error", err => reject(err));
    });
}

function requireAdmin(req, res, checkCsrfToken = true) {
    const session = getSession(req);
    if (!session) {
        sendJson(res, 401, { error: "Authentication required. Please sign in." });
        return null;
    }
    if (session.role !== "admin") {
        sendJson(res, 403, { error: "Forbidden: administrator role required." });
        return null;
    }
    if (checkCsrfToken && !verifyCsrf(req, session)) {
        sendJson(res, 403, { error: "Invalid or missing CSRF token." });
        return null;
    }
    return session;
}

// --- REQUEST ROUTER ---
async function handleApi(req, res, pathname) {
    const method = req.method || "GET";

    // Health check
    if (method === "GET" && pathname === "/api/health") {
        return sendJson(res, 200, { status: "ok", hasAdminUser: getUsers().length > 0 });
    }

    // Auth: check session
    if (method === "GET" && pathname === "/api/auth/session") {
        const session = getSession(req);
        if (!session) {
            return sendJson(res, 200, { authenticated: false, user: null, hasAdminUser: getUsers().length > 0 });
        }
        return sendJson(res, 200, {
            authenticated: true,
            user: { username: session.username, role: session.role },
            csrfToken: session.csrfToken,
            hasAdminUser: true
        });
    }

    // Auth: login
    if (method === "POST" && pathname === "/api/auth/login") {
        const ip = req.socket.remoteAddress || "unknown";
        const limit = checkLoginRateLimit(ip);
        if (!limit.allowed) {
            res.setHeader("Retry-After", String(limit.retryAfterSec));
            return sendJson(res, 429, { error: `Too many failed attempts. Try again in ${Math.ceil(limit.retryAfterSec / 60)} minute(s).` });
        }

        const users = getUsers();
        if (users.length === 0) {
            return sendJson(res, 503, {
                error: "No admin account has been configured yet. Run 'node server/setup-admin.js' on the server."
            });
        }

        const body = await readJsonBody(req);
        const username = typeof body.username === "string" ? body.username.trim() : "";
        const password = typeof body.password === "string" ? body.password : "";

        const user = users.find(u => typeof u.username === "string" && u.username.toLowerCase() === username.toLowerCase());
        const passwordOk = user && verifyPassword(password, user.passwordHash);

        if (!user || !passwordOk) {
            recordLoginFailure(ip);
            return sendJson(res, 401, { error: "Invalid username or password." });
        }

        clearLoginFailures(ip);
        const token = crypto.randomBytes(32).toString("hex");
        const csrfToken = crypto.randomBytes(24).toString("hex");
        sessions.set(token, {
            username: user.username,
            role: user.role || "admin",
            csrfToken,
            expiresAt: Date.now() + SESSION_TTL_MS
        });

        setSessionCookie(res, token, Math.floor(SESSION_TTL_MS / 1000));
        return sendJson(res, 200, {
            authenticated: true,
            user: { username: user.username, role: user.role || "admin" },
            csrfToken
        });
    }

    // Auth: logout
    if (method === "POST" && pathname === "/api/auth/logout") {
        const session = getSession(req);
        if (session) {
            if (!verifyCsrf(req, session)) {
                return sendJson(res, 403, { error: "Invalid CSRF token." });
            }
            sessions.delete(session.token);
        }
        setSessionCookie(res, "", 0);
        return sendJson(res, 200, { ok: true });
    }

    // Public read endpoints
    if (method === "GET" && pathname === "/api/locations") {
        return sendJson(res, 200, { locations: getLocations() });
    }

    if (method === "GET" && pathname === "/api/notices") {
        return sendJson(res, 200, { notices: getNotices() });
    }

    // Admin write: add location
    if (method === "POST" && pathname === "/api/locations") {
        if (!requireAdmin(req, res)) return;
        const body = await readJsonBody(req);
        const resVal = validateLocationRecord(body);
        if (!resVal.valid) return sendJson(res, 400, { error: resVal.reason });

        const list = getLocations();
        if (list.some(l => l.name.toLowerCase() === resVal.location.name.toLowerCase())) {
            return sendJson(res, 409, { error: `A location named "${resVal.location.name}" already exists.` });
        }
        list.push(resVal.location);
        writeJsonAtomic(LOCATIONS_FILE, list);
        return sendJson(res, 201, { location: resVal.location, locations: list });
    }

    // Admin write: reorder all locations
    if (method === "PUT" && pathname === "/api/locations-order") {
        if (!requireAdmin(req, res)) return;
        const body = await readJsonBody(req);
        if (!Array.isArray(body.order)) return sendJson(res, 400, { error: "Expected an array of location names in 'order'." });
        const list = getLocations();
        const byName = new Map(list.map(l => [l.name.toLowerCase(), l]));
        const reordered = [];
        const used = new Set();
        for (const name of body.order) {
            if (typeof name !== "string") continue;
            const key = name.toLowerCase();
            if (byName.has(key) && !used.has(key)) {
                reordered.push(byName.get(key));
                used.add(key);
            }
        }
        for (const loc of list) {
            if (!used.has(loc.name.toLowerCase())) reordered.push(loc);
        }
        writeJsonAtomic(LOCATIONS_FILE, reordered);
        return sendJson(res, 200, { locations: reordered });
    }

    // Admin write: import validated locations
    if (method === "POST" && pathname === "/api/locations/import") {
        if (!requireAdmin(req, res)) return;
        const body = await readJsonBody(req);
        const validation = validateLocationsArray(body.locations);
        if (!validation.valid) return sendJson(res, 400, { error: validation.error });
        writeJsonAtomic(LOCATIONS_FILE, validation.locations);
        return sendJson(res, 200, { locations: validation.locations });
    }

    // Admin write: reset defaults
    if (method === "POST" && pathname === "/api/locations/reset") {
        if (!requireAdmin(req, res)) return;
        const defaults = getDefaultLocations();
        writeJsonAtomic(LOCATIONS_FILE, defaults);
        return sendJson(res, 200, { locations: defaults });
    }

    // Admin write: update room status
    const statusMatch = pathname.match(/^\/api\/locations\/([^/]+)\/status$/);
    if (method === "PATCH" && statusMatch) {
        if (!requireAdmin(req, res)) return;
        const targetName = decodeURIComponent(statusMatch[1]);
        const body = await readJsonBody(req);
        if (!VALID_STATUSES.has(body.status)) {
            return sendJson(res, 400, { error: "Invalid status. Expected available, occupied, or maintenance." });
        }
        const list = getLocations();
        const idx = list.findIndex(l => l.name.toLowerCase() === targetName.toLowerCase());
        if (idx === -1) return sendJson(res, 404, { error: "Location not found." });
        list[idx] = { ...list[idx], status: body.status };
        writeJsonAtomic(LOCATIONS_FILE, list);
        return sendJson(res, 200, { location: list[idx], locations: list });
    }

    // Admin write: edit / delete single location
    const locMatch = pathname.match(/^\/api\/locations\/([^/]+)$/);
    if (locMatch) {
        const targetName = decodeURIComponent(locMatch[1]);
        if (method === "PUT") {
            if (!requireAdmin(req, res)) return;
            const body = await readJsonBody(req);
            const resVal = validateLocationRecord(body);
            if (!resVal.valid) return sendJson(res, 400, { error: resVal.reason });

            const list = getLocations();
            const idx = list.findIndex(l => l.name.toLowerCase() === targetName.toLowerCase());
            if (idx === -1) return sendJson(res, 404, { error: "Location not found." });

            const duplicate = list.some((l, i) => i !== idx && l.name.toLowerCase() === resVal.location.name.toLowerCase());
            if (duplicate) {
                return sendJson(res, 409, { error: `A location named "${resVal.location.name}" already exists.` });
            }
            list[idx] = { ...list[idx], ...resVal.location };
            writeJsonAtomic(LOCATIONS_FILE, list);
            return sendJson(res, 200, { location: list[idx], locations: list });
        }

        if (method === "DELETE") {
            if (!requireAdmin(req, res)) return;
            const list = getLocations();
            const next = list.filter(l => l.name.toLowerCase() !== targetName.toLowerCase());
            if (next.length === list.length) return sendJson(res, 404, { error: "Location not found." });
            writeJsonAtomic(LOCATIONS_FILE, next);
            return sendJson(res, 200, { locations: next });
        }
    }

    // Admin write: notices
    if (method === "POST" && pathname === "/api/notices") {
        if (!requireAdmin(req, res)) return;
        const body = await readJsonBody(req);
        const text = typeof body.text === "string" ? body.text.trim().slice(0, 300) : "";
        if (!text) return sendJson(res, 400, { error: "Notice text is required." });

        const list = getNotices();
        const isActive = Boolean(body.isActive);
        if (isActive) list.forEach(n => { n.isActive = false; });

        const notice = {
            id: `notice-${crypto.randomBytes(6).toString("hex")}`,
            text,
            isActive,
            createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        };
        list.unshift(notice);
        writeJsonAtomic(NOTICES_FILE, list);
        return sendJson(res, 201, { notice, notices: list });
    }

    const noticeMatch = pathname.match(/^\/api\/notices\/([^/]+)$/);
    if (noticeMatch) {
        const noticeId = decodeURIComponent(noticeMatch[1]);
        if (method === "PATCH") {
            if (!requireAdmin(req, res)) return;
            const body = await readJsonBody(req);
            const list = getNotices();
            const target = list.find(n => n.id === noticeId);
            if (!target) return sendJson(res, 404, { error: "Notice not found." });

            const nextActive = Boolean(body.isActive);
            if (nextActive) list.forEach(n => { n.isActive = false; });
            target.isActive = nextActive;
            writeJsonAtomic(NOTICES_FILE, list);
            return sendJson(res, 200, { notice: target, notices: list });
        }
        if (method === "DELETE") {
            if (!requireAdmin(req, res)) return;
            const list = getNotices();
            const next = list.filter(n => n.id !== noticeId);
            if (next.length === list.length) return sendJson(res, 404, { error: "Notice not found." });
            writeJsonAtomic(NOTICES_FILE, next);
            return sendJson(res, 200, { notices: next });
        }
    }

    return sendJson(res, 404, { error: "API route not found." });
}

function handleStatic(req, res, pathname) {
    if (req.method !== "GET" && req.method !== "HEAD") {
        setSecurityHeaders(res, false);
        res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Method Not Allowed");
    }

    const entry = STATIC_FILES.get(pathname);
    if (!entry) {
        setSecurityHeaders(res, false);
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Not Found");
    }

    const fullPath = path.resolve(PUBLIC_DIR, entry.file);
    if (!fullPath.startsWith(PUBLIC_DIR + path.sep)) {
        setSecurityHeaders(res, false);
        res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Forbidden");
    }

    let stats;
    try {
        stats = fs.statSync(fullPath);
    } catch {
        setSecurityHeaders(res, false);
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Not Found");
    }

    if (!stats.isFile()) {
        setSecurityHeaders(res, false);
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Not Found");
    }

    setSecurityHeaders(res, false);
    const content = fs.readFileSync(fullPath);
    res.writeHead(200, {
        "Content-Type": entry.type,
        "Content-Length": content.length
    });
    if (req.method === "HEAD") return res.end();
    return res.end(content);
}

const server = http.createServer(async (req, res) => {
    try {
        const parsed = new URL(req.url || "/", `http://${req.headers.host || `${HOST}:${PORT}`}`);
        const pathname = parsed.pathname;

        if (pathname.startsWith("/api/")) {
            await handleApi(req, res, pathname);
        } else {
            handleStatic(req, res, pathname);
        }
    } catch (err) {
        const status = err && Number.isInteger(err.status) ? err.status : 500;
        const msg = status < 500 ? err.message : "Internal server error.";
        if (!res.headersSent) {
            sendJson(res, status, { error: msg });
        }
    }
});

server.listen(PORT, HOST, () => {
    console.log(`CampusConnect server running at http://${HOST}:${PORT}`);
    if (getUsers().length === 0) {
        console.log("Notice: No admin account configured yet. Run: node server/setup-admin.js");
    }
});
