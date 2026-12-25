/* ==========================================
   CAMPUSCONNECT - ARMIET SMART NAVIGATION
   Two-Floor Wayfinding, Directory & Backend-Ready Admin Portal
========================================== */

// --- DEFAULT LOCATIONS DATASET (44 VERIFIED CAMPUS ENTRIES) ---
const defaultLocations = [
    // GROUND FLOOR - LEVEL 00 (24)
    {
        name: "Chemistry Lab",
        floor: "ground",
        category: "lab",
        className: "chem",
        icon: "fa-flask",
        desc: "Equipped for applied chemistry, qualitative analysis, and titration experiments.",
        wing: "North Wing",
        nearestStairs: "West Stairs",
        doorSide: "north",
        status: "available"
    },
    {
        name: "Physics Lab",
        floor: "ground",
        category: "lab",
        className: "physics",
        icon: "fa-atom",
        desc: "Optics, mechanics, spectrometer, and laser measurement test setups.",
        wing: "North Wing",
        nearestStairs: "West Stairs",
        doorSide: "north",
        status: "available"
    },
    {
        name: "BEE Lab",
        floor: "ground",
        category: "lab",
        className: "bee",
        icon: "fa-bolt",
        desc: "Basic Electrical Engineering test benches, circuit kits, and transformer tests.",
        wing: "North Wing",
        nearestStairs: "West Stairs",
        doorSide: "north",
        status: "available"
    },
    {
        name: "Language Lab",
        floor: "ground",
        category: "lab",
        className: "language",
        icon: "fa-language",
        desc: "Interactive multimedia workstations for language training and verbal communication skills.",
        wing: "North Wing",
        nearestStairs: "West Stairs",
        doorSide: "north",
        status: "available"
    },
    {
        name: "Mechanics Lab",
        floor: "ground",
        category: "lab",
        className: "mechanics",
        icon: "fa-gears",
        desc: "Engineering mechanics, centroid rigs, friction tests, and belt-drive mechanisms.",
        wing: "North Wing",
        nearestStairs: "East Stairs",
        doorSide: "north",
        status: "available"
    },
    {
        name: "HOD Cabin",
        floor: "ground",
        category: "office",
        className: "hod",
        icon: "fa-user-tie",
        desc: "Department Head office for academic inquiries, parent meetings, and faculty consultation.",
        wing: "North Wing",
        nearestStairs: "East Stairs",
        doorSide: "north",
        status: "available"
    },
    {
        name: "Store Room",
        floor: "ground",
        category: "other",
        className: "store",
        icon: "fa-box",
        desc: "Central materials storage and laboratory replenishment inventory.",
        wing: "North Wing",
        nearestStairs: "East Stairs",
        doorSide: "north",
        status: "available"
    },
    {
        name: "Admin Office",
        floor: "ground",
        category: "office",
        className: "admin",
        icon: "fa-building-user",
        desc: "Admissions, university registrations, fee counters, and student verification records.",
        wing: "West Wing",
        nearestStairs: "West Stairs",
        doorSide: "west",
        status: "available"
    },
    {
        name: "Main Entrance",
        floor: "ground",
        category: "common",
        className: "entrance",
        icon: "fa-door-open",
        desc: "Primary security checkpoint and campus entrance foyer with visitor check-in.",
        wing: "West Wing",
        nearestStairs: "West Stairs",
        doorSide: "west",
        status: "available"
    },
    {
        name: "Assembly Area",
        floor: "ground",
        category: "common",
        className: "assembly",
        icon: "fa-people-group",
        desc: "Spacious assembly zone for college ceremonies, briefings, and morning gatherings.",
        wing: "West Wing",
        nearestStairs: "West Stairs",
        doorSide: "west",
        status: "available"
    },
    {
        name: "Principal Cabin",
        floor: "ground",
        category: "office",
        className: "principal",
        icon: "fa-user-shield",
        desc: "Executive office of the College Principal and senior institutional administration.",
        wing: "West Wing",
        nearestStairs: "West Stairs",
        doorSide: "west",
        status: "available"
    },
    {
        name: "Common Room",
        floor: "ground",
        category: "common",
        className: "commonroom",
        icon: "fa-users",
        desc: "Recreational lounge space for students with seating and notice boards.",
        wing: "West Wing",
        nearestStairs: "West Stairs",
        doorSide: "west",
        status: "available"
    },
    {
        name: "Shop",
        floor: "ground",
        category: "common",
        className: "shop",
        icon: "fa-cart-shopping",
        desc: "Campus stationery store, printout services, journal sheets, and engineering supplies.",
        wing: "East Wing",
        nearestStairs: "East Stairs",
        doorSide: "east",
        status: "available"
    },
    {
        name: "ETC Lab",
        floor: "ground",
        category: "lab",
        className: "etc",
        icon: "fa-microchip",
        desc: "Electronics and Telecommunication prototyping equipment and oscilloscope stations.",
        wing: "East Wing",
        nearestStairs: "East Stairs",
        doorSide: "east",
        status: "available"
    },
    {
        name: "Dark Room Lab",
        floor: "ground",
        category: "lab",
        className: "darklab",
        icon: "fa-camera",
        desc: "Optics testing, spectroscopy, and light-sensitive physics experiments.",
        wing: "East Wing",
        nearestStairs: "East Stairs",
        doorSide: "east",
        status: "available"
    },
    {
        name: "Drone Lab",
        floor: "ground",
        category: "lab",
        className: "dronelab",
        icon: "fa-helicopter",
        desc: "UAV fabrication, drone calibration, flight telemetry, and robotics testing.",
        wing: "East Wing",
        nearestStairs: "East Stairs",
        doorSide: "east",
        status: "available"
    },
    {
        name: "C1",
        floor: "ground",
        category: "classroom",
        className: "c1",
        icon: "fa-chalkboard",
        desc: "Smart lecture hall C1 equipped with high-resolution digital projection.",
        wing: "South Wing",
        nearestStairs: "West Stairs",
        doorSide: "south",
        status: "occupied"
    },
    {
        name: "C2",
        floor: "ground",
        category: "classroom",
        className: "c2",
        icon: "fa-chalkboard",
        desc: "Undergraduate engineering classroom C2 with multimedia board.",
        wing: "South Wing",
        nearestStairs: "West Stairs",
        doorSide: "south",
        status: "available"
    },
    {
        name: "Lab 3",
        floor: "ground",
        category: "lab",
        className: "lab3",
        icon: "fa-vial",
        desc: "General computing and hardware experimental lab 3.",
        wing: "South Wing",
        nearestStairs: "West Stairs",
        doorSide: "south",
        status: "available"
    },
    {
        name: "Lab 2",
        floor: "ground",
        category: "lab",
        className: "lab2",
        icon: "fa-vial",
        desc: "Algorithm programming and software development lab 2.",
        wing: "South Wing",
        nearestStairs: "East Stairs",
        doorSide: "south",
        status: "available"
    },
    {
        name: "Lab 1",
        floor: "ground",
        category: "lab",
        className: "lab1",
        icon: "fa-vial",
        desc: "High-throughput foundational computer programming lab 1.",
        wing: "South Wing",
        nearestStairs: "East Stairs",
        doorSide: "south",
        status: "available"
    },
    {
        name: "AR/VR Lab",
        floor: "ground",
        category: "lab",
        className: "arvr",
        icon: "fa-vr-cardboard",
        desc: "Spatial computing workstations, VR headsets, and 3D immersive simulation setups.",
        wing: "South Wing",
        nearestStairs: "East Stairs",
        doorSide: "south",
        status: "available"
    },
    {
        name: "Ground Floor Stairs Left",
        floor: "ground",
        category: "stairs",
        className: "ground-stairs-left",
        icon: "fa-stairs",
        desc: "West staircase connecting Ground Floor with Level 01 near Computer Lab.",
        wing: "West Wing",
        nearestStairs: "Self",
        doorSide: "north",
        status: "available"
    },
    {
        name: "Ground Floor Stairs Right",
        floor: "ground",
        category: "stairs",
        className: "ground-stairs-right",
        icon: "fa-stairs",
        desc: "East staircase connecting Ground Floor with Level 01 near Room C11 & Drawing Room.",
        wing: "East Wing",
        nearestStairs: "Self",
        doorSide: "north",
        status: "available"
    },

    // FIRST FLOOR - LEVEL 01 (20)
    {
        name: "Computer Lab",
        floor: "first",
        category: "lab",
        className: "computerlab",
        icon: "fa-computer",
        desc: "Advanced computing center for cloud computing, cybersecurity, and coding practicals.",
        wing: "North Wing",
        nearestStairs: "West Stairs",
        doorSide: "north",
        status: "available"
    },
    {
        name: "Exam Section",
        floor: "first",
        category: "office",
        className: "examsection",
        icon: "fa-file-circle-check",
        desc: "Examination administration, university results, revaluation, and hall ticket issuance.",
        wing: "North Wing",
        nearestStairs: "West Stairs",
        doorSide: "north",
        status: "available"
    },
    {
        name: "Placement Cell",
        floor: "first",
        category: "office",
        className: "placement",
        icon: "fa-briefcase",
        desc: "Corporate recruitment drives, interview cabins, and student internship desk.",
        wing: "North Wing",
        nearestStairs: "East Stairs",
        doorSide: "north",
        status: "available"
    },
    {
        name: "UG 19",
        floor: "first",
        category: "classroom",
        className: "ug19",
        icon: "fa-door-closed",
        desc: "Undergraduate degree lecture theater UG 19 with acoustic sound system.",
        wing: "North Wing",
        nearestStairs: "East Stairs",
        doorSide: "north",
        status: "available"
    },
    {
        name: "UG 18",
        floor: "first",
        category: "classroom",
        className: "ug18",
        icon: "fa-door-closed",
        desc: "Tiered seating lecture classroom UG 18 for senior division engineering courses.",
        wing: "East Wing",
        nearestStairs: "East Stairs",
        doorSide: "east",
        status: "available"
    },
    {
        name: "UG 16",
        floor: "first",
        category: "classroom",
        className: "ug16",
        icon: "fa-door-closed",
        desc: "Undergraduate classroom UG 16 with smart interactive whiteboard.",
        wing: "East Wing",
        nearestStairs: "East Stairs",
        doorSide: "east",
        status: "occupied"
    },
    {
        name: "UG 15 Lab",
        floor: "first",
        category: "lab",
        className: "ug15lab",
        icon: "fa-flask",
        desc: "Specialized undergraduate research and embedded systems project laboratory.",
        wing: "East Wing",
        nearestStairs: "East Stairs",
        doorSide: "east",
        status: "available"
    },
    {
        name: "Room C11",
        floor: "first",
        category: "classroom",
        className: "roomc11",
        icon: "fa-chalkboard",
        desc: "Spacious classroom C11 for departmental tutorials and seminar talks.",
        wing: "East Wing",
        nearestStairs: "East Stairs",
        doorSide: "east",
        status: "available"
    },
    {
        name: "Lift",
        floor: "first",
        category: "stairs",
        className: "lift",
        icon: "fa-elevator",
        desc: "Elevator connecting Ground Floor and Level 01 with wheelchair accessibility.",
        wing: "Central Core",
        nearestStairs: "Self",
        doorSide: "center",
        status: "available"
    },
    {
        name: "IT Lab",
        floor: "first",
        category: "lab",
        className: "itlab",
        icon: "fa-laptop-code",
        desc: "Information Technology lab for full-stack web development and database management.",
        wing: "Central Core",
        nearestStairs: "East Stairs",
        doorSide: "center",
        status: "available"
    },
    {
        name: "MMS Hall",
        floor: "first",
        category: "common",
        className: "mmshall",
        icon: "fa-person-chalkboard",
        desc: "Executive conference auditorium and symposium hall for academic presentations.",
        wing: "Central Core",
        nearestStairs: "West Stairs",
        doorSide: "center",
        status: "available"
    },
    {
        name: "AIML Lab 14",
        floor: "first",
        category: "lab",
        className: "aiml14",
        icon: "fa-robot",
        desc: "Equipped with high-performance GPU workstations for machine learning and AI algorithms.",
        wing: "South Wing",
        nearestStairs: "West Stairs",
        doorSide: "south",
        status: "available"
    },
    {
        name: "AIML Lab 15",
        floor: "first",
        category: "lab",
        className: "aiml15",
        icon: "fa-robot",
        desc: "Deep Learning, neural computing, and computer vision experimental setup.",
        wing: "South Wing",
        nearestStairs: "West Stairs",
        doorSide: "south",
        status: "maintenance"
    },
    {
        name: "CESE",
        floor: "first",
        category: "classroom",
        className: "cese",
        icon: "fa-door-closed",
        desc: "Computer Engineering & Software Engineering departmental classroom.",
        wing: "South Wing",
        nearestStairs: "West Stairs",
        doorSide: "south",
        status: "available"
    },
    {
        name: "CETE",
        floor: "first",
        category: "classroom",
        className: "cete",
        icon: "fa-door-closed",
        desc: "Computer Engineering & Telecommunication departmental classroom.",
        wing: "South Wing",
        nearestStairs: "West Stairs",
        doorSide: "south",
        status: "available"
    },
    {
        name: "UG 08",
        floor: "first",
        category: "classroom",
        className: "ug08",
        icon: "fa-door-closed",
        desc: "Undergraduate lecture hall UG 08 with audio-visual system.",
        wing: "South Wing",
        nearestStairs: "East Stairs",
        doorSide: "south",
        status: "available"
    },
    {
        name: "UG 09",
        floor: "first",
        category: "classroom",
        className: "ug09",
        icon: "fa-door-closed",
        desc: "Undergraduate lecture classroom UG 09 for semester lecture tracks.",
        wing: "South Wing",
        nearestStairs: "East Stairs",
        doorSide: "south",
        status: "available"
    },
    {
        name: "Drawing Room",
        floor: "first",
        category: "classroom",
        className: "drawing",
        icon: "fa-pencil",
        desc: "Engineering graphics and drafting studio with drafting tables and CAD workstations.",
        wing: "South Wing",
        nearestStairs: "East Stairs",
        doorSide: "south",
        status: "available"
    },
    {
        name: "First Floor Stairs Top",
        floor: "first",
        category: "stairs",
        className: "first-stairs-top",
        icon: "fa-stairs",
        desc: "West staircase connecting to Ground Floor near Chemistry & Physics Labs.",
        wing: "West Wing",
        nearestStairs: "Self",
        doorSide: "north",
        status: "available"
    },
    {
        name: "First Floor Stairs Right",
        floor: "first",
        category: "stairs",
        className: "first-stairs-right",
        icon: "fa-stairs",
        desc: "East staircase connecting to Ground Floor near Drone Lab & Dark Room.",
        wing: "East Wing",
        nearestStairs: "Self",
        doorSide: "east",
        status: "available"
    }
];

// --- CONSTANTS & ALLOWLISTS ---
const VALID_FLOORS = ["ground", "first"];
const VALID_CATEGORIES = ["lab", "classroom", "office", "common", "stairs", "other"];
const VALID_STATUSES = ["available", "occupied", "maintenance"];
const VALID_DOOR_SIDES = ["north", "south", "west", "east", "center"];
const STORAGE_KEYS = {
    locations: "campusconnect_custom_locations",
    notices: "campusconnect_admin_notices",
    theme: "campusconnect_theme",
    views: "campusconnect_room_views"
};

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

// --- INLINE SVG FALLBACKS FOR MISSING LOCAL BRAND ASSETS ---
const FALLBACK_LOGO_SVG =
    "data:image/svg+xml," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 40" role="img" aria-label="ARMIET">
            <rect width="140" height="40" rx="6" fill="#1E293B"/>
            <rect x="8" y="8" width="24" height="24" rx="5" fill="#2563EB"/>
            <path d="M20 13l7 3.5v4.5c0 4-2.8 6.8-7 8-4.2-1.2-7-4-7-8v-4.5L20 13z" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
            <text x="41" y="25" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" letter-spacing="0.8">ARMIET</text>
        </svg>`
    );

const FALLBACK_EMBLEM_SVG =
    "data:image/svg+xml," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="ARMIET Emblem">
            <rect width="64" height="64" rx="12" fill="#EFF6FF" stroke="#CBD5E1" stroke-width="2"/>
            <path d="M32 12l18 8v12c0 10.5-7.4 17.6-18 20-10.6-2.4-18-9.5-18-20V20l18-8z" fill="#2563EB"/>
            <text x="32" y="38" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="800" fill="#FFFFFF">A</text>
        </svg>`
    );

// --- SECURITY & UTILITY HELPERS ---
function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function sanitizeIconClass(icon) {
    const clean = String(icon || "").trim();
    return ICON_ALLOWLIST.has(clean) ? clean : "fa-location-dot";
}

function cloneLocations(list) {
    return list.map(item => ({ ...item }));
}

function safeStorageGet(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function safeStorageSet(key, value) {
    try {
        localStorage.setItem(key, value);
        return true;
    } catch {
        return false;
    }
}

function safeStorageRemove(key) {
    try {
        localStorage.removeItem(key);
    } catch {
        // Ignore storage restrictions
    }
}

function validateLocationRecord(item) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
        return { valid: false, reason: "Each location entry must be an object." };
    }
    const name = typeof item.name === "string" ? item.name.trim() : "";
    if (!name || name.length > 60) {
        return { valid: false, reason: "Each location must have a name (1–60 characters)." };
    }
    if (!VALID_FLOORS.includes(item.floor)) {
        return { valid: false, reason: `Invalid floor for "${name}". Expected "ground" or "first".` };
    }
    const category = VALID_CATEGORIES.includes(item.category) ? item.category : "other";
    const status = VALID_STATUSES.includes(item.status) ? item.status : "available";
    const doorSide = VALID_DOOR_SIDES.includes(item.doorSide) ? item.doorSide : "north";
    const wing = typeof item.wing === "string" && item.wing.trim() ? item.wing.trim().slice(0, 40) : "North Wing";
    const desc = typeof item.desc === "string" && item.desc.trim()
        ? item.desc.trim().slice(0, 300)
        : `${name} located on ${item.floor === "ground" ? "Ground Floor (L00)" : "First Floor (L01)"}.`;
    const nearestStairs = typeof item.nearestStairs === "string" && item.nearestStairs.trim()
        ? item.nearestStairs.trim().slice(0, 40)
        : (wing.includes("West") ? "West Stairs" : "East Stairs");
    const className = typeof item.className === "string" && /^[a-z0-9-]+$/i.test(item.className.trim())
        ? item.className.trim()
        : name.toLowerCase().replace(/[^a-z0-9]/g, "");

    return {
        valid: true,
        location: {
            name,
            floor: item.floor,
            category,
            className,
            icon: sanitizeIconClass(item.icon),
            desc,
            wing,
            nearestStairs,
            doorSide,
            status
        }
    };
}

function validateLocationsArray(data) {
    if (!Array.isArray(data) || data.length === 0) {
        return { valid: false, error: "JSON must be a non-empty array of campus location objects." };
    }
    const seen = new Set();
    const cleaned = [];
    for (let i = 0; i < data.length; i++) {
        const res = validateLocationRecord(data[i]);
        if (!res.valid) {
            return { valid: false, error: `Entry #${i + 1}: ${res.reason}` };
        }
        const key = res.location.name.toLowerCase();
        if (seen.has(key)) {
            return { valid: false, error: `Duplicate location name found: "${res.location.name}".` };
        }
        seen.add(key);
        cleaned.push(res.location);
    }
    return { valid: true, locations: cleaned };
}

function validateNoticesArray(data) {
    if (!Array.isArray(data)) return [];
    return data
        .filter(n => n && typeof n === "object" && typeof n.text === "string" && n.text.trim())
        .map((n, idx) => ({
            id: typeof n.id === "string" && n.id.trim() ? n.id.trim() : `notice-${idx}-${Date.now()}`,
            text: n.text.trim().slice(0, 300),
            isActive: Boolean(n.isActive),
            createdAt: typeof n.createdAt === "string" && n.createdAt.trim() ? n.createdAt.trim() : "Saved"
        }));
}

function getStatusLabel(status) {
    if (status === "occupied") return "In Class";
    if (status === "maintenance") return "Maintenance";
    return "Available";
}

function getFloorLabel(floor) {
    return floor === "ground" ? "Ground Floor (L00)" : "First Floor (L01)";
}

// --- BACKEND-READY AUTH & API SERVICE ---
// Contains NO passwords and NEVER grants client-side admin access.
// Automatically connects when served via http(s):// from server/server.js, or via window.CAMPUSCONNECT_API_BASE.
const AuthService = {
    csrfToken: null,
    backendConnected: false,
    hasAdminUser: false,

    getApiBase() {
        if (typeof window.CAMPUSCONNECT_API_BASE === "string" && window.CAMPUSCONNECT_API_BASE.trim()) {
            return window.CAMPUSCONNECT_API_BASE.trim().replace(/\/+$/, "");
        }
        if (window.location && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
            return window.location.origin;
        }
        return "";
    },

    isConfigured() {
        return Boolean(this.getApiBase());
    },

    async request(path, options = {}) {
        const base = this.getApiBase();
        if (!base) {
            return { ok: false, status: 0, data: { error: "Backend server not connected." } };
        }
        const headers = { Accept: "application/json", ...(options.headers || {}) };
        if (options.body !== undefined) {
            headers["Content-Type"] = "application/json";
        }
        const method = (options.method || "GET").toUpperCase();
        if (method !== "GET" && method !== "HEAD" && this.csrfToken) {
            headers["X-CSRF-Token"] = this.csrfToken;
        }
        try {
            const res = await fetch(`${base}${path}`, {
                ...options,
                method,
                headers,
                credentials: "include"
            });
            const data = await res.json().catch(() => ({}));
            if (res.status === 401 && path !== "/api/auth/login") {
                state.isAdminAuthenticated = false;
                state.adminUser = null;
                this.csrfToken = null;
                updateAdminNavState();
            }
            return { ok: res.ok, status: res.status, data };
        } catch {
            return { ok: false, status: 0, data: { error: "Could not reach the backend server." } };
        }
    },

    async checkSession() {
        if (!this.isConfigured()) {
            this.backendConnected = false;
            this.hasAdminUser = false;
            this.csrfToken = null;
            return { authenticated: false, user: null, configured: false };
        }
        const res = await this.request("/api/auth/session", { method: "GET" });
        if (res.status === 0 || !res.ok) {
            this.backendConnected = false;
            this.hasAdminUser = false;
            this.csrfToken = null;
            return { authenticated: false, user: null, configured: false };
        }
        this.backendConnected = true;
        this.hasAdminUser = Boolean(res.data && res.data.hasAdminUser);
        this.csrfToken = res.data && res.data.csrfToken ? res.data.csrfToken : null;
        return {
            authenticated: Boolean(res.data && res.data.authenticated),
            user: res.data && res.data.user ? res.data.user : null,
            configured: true
        };
    },

    async login(username, password) {
        if (!this.isConfigured()) {
            return {
                ok: false,
                error: "Admin login requires the backend server. Run 'node server/server.js' and open http://127.0.0.1:3000."
            };
        }
        const res = await this.request("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({ username, password })
        });
        if (!res.ok) {
            return { ok: false, error: res.data.error || "Invalid credentials or access denied." };
        }
        this.backendConnected = true;
        this.hasAdminUser = true;
        this.csrfToken = res.data.csrfToken || null;
        return { ok: true, user: res.data.user || { username } };
    },

    async logout() {
        if (!this.isConfigured()) return;
        await this.request("/api/auth/logout", { method: "POST" });
        this.csrfToken = null;
    }
};

// Clear any legacy spoofable client-side admin session key if present
safeStorageRemove("campusconnect_admin_session");

// --- STATE ---
let locations = [];
let campusNotices = [];
let roomViewCounts = {};
let activeModalLocation = null;
let toastTimer = null;
let lastFocusedElement = null;
let suggestionActiveIndex = -1;
let currentSuggestions = [];
let confirmResolver = null;
let draggedLocationName = null;

const state = {
    currentFloor: "ground",
    activeRoute: null,
    isSpeaking: false,
    zoomLevel: 1,
    accessibleMode: false,
    isAdminAuthenticated: false,
    adminUser: null,
    adminActiveTab: "overview"
};

// --- DATA INITIALIZATION ---
function loadLocationsDatabase() {
    const saved = safeStorageGet(STORAGE_KEYS.locations);
    if (!saved) {
        locations = cloneLocations(defaultLocations);
        return;
    }
    try {
        const parsed = JSON.parse(saved);
        const validation = validateLocationsArray(parsed);
        if (validation.valid) {
            locations = validation.locations;
            return;
        }
        console.warn("Saved locations failed schema validation; using defaults.", validation.error);
    } catch (err) {
        console.warn("Corrupted locations in storage; using defaults.", err);
    }
    locations = cloneLocations(defaultLocations);
}

function loadRoomViewCounts() {
    const saved = safeStorageGet(STORAGE_KEYS.views);
    if (!saved) {
        roomViewCounts = {};
        return;
    }
    try {
        const parsed = JSON.parse(saved);
        roomViewCounts = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
        roomViewCounts = {};
    }
}

function recordRoomView(name) {
    if (!name) return;
    roomViewCounts[name] = (Number(roomViewCounts[name]) || 0) + 1;
    safeStorageSet(STORAGE_KEYS.views, JSON.stringify(roomViewCounts));
}

function loadCampusNotices() {
    const defaultNotices = [
        {
            id: "notice-1",
            text: "Welcome to ARMIET Smart Campus Navigation. Select any room on Ground Floor (L00) or First Floor (L01) for corridor directions.",
            isActive: true,
            createdAt: "Default"
        }
    ];
    const saved = safeStorageGet(STORAGE_KEYS.notices);
    if (!saved) {
        campusNotices = defaultNotices;
        return;
    }
    try {
        const parsed = JSON.parse(saved);
        const validated = validateNoticesArray(parsed);
        campusNotices = validated.length > 0 || (Array.isArray(parsed) && parsed.length === 0)
            ? validated
            : defaultNotices;
    } catch {
        campusNotices = defaultNotices;
    }
}

loadLocationsDatabase();
loadRoomViewCounts();
loadCampusNotices();

// --- DOM REFERENCES ---
const searchInput = document.getElementById("searchInput");
const suggestions = document.getElementById("suggestions");
const clearBtn = document.getElementById("clearBtn");

const floorButtons = document.querySelectorAll(".floor-btn");
const floorMaps = document.querySelectorAll(".floor-map");
const mapZoomStage = document.getElementById("mapZoomStage");
const zoomReadout = document.getElementById("zoomReadout");

const startSelect = document.getElementById("startLocation");
const destinationSelect = document.getElementById("destinationLocation");
const routeBtn = document.getElementById("routeBtn");
const swapBtn = document.getElementById("swapBtn");
const resetBtn = document.getElementById("resetBtn");
const routeResult = document.getElementById("routeResult");
const accessibleToggle = document.getElementById("accessibleToggle");

const crossFloorBanner = document.getElementById("crossFloorBanner");
const crossFloorText = document.getElementById("crossFloorText");
const legTabGround = document.getElementById("legTabGround");
const legTabFirst = document.getElementById("legTabFirst");

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const themeToggle = document.getElementById("themeToggle");

const directorySearchInput = document.getElementById("directorySearchInput");
const directoryFloorFilter = document.getElementById("directoryFloorFilter");
const directoryClearBtn = document.getElementById("directoryClearBtn");
const directoryCount = document.getElementById("directoryCount");
const filterButtons = document.querySelectorAll(".location-filter-btn");
const locationGrid = document.getElementById("locationGrid");

const zoomInBtn = document.getElementById("zoomInBtn");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const zoomResetBtn = document.getElementById("zoomResetBtn");
const mapViewport = document.getElementById("mapViewport");

const roomModalBackdrop = document.getElementById("roomModalBackdrop");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalIcon = document.getElementById("modalIcon");
const modalCategory = document.getElementById("modalCategory");
const modalFloor = document.getElementById("modalFloor");
const modalStatusBadge = document.getElementById("modalStatusBadge");
const modalName = document.getElementById("modalName");
const modalDesc = document.getElementById("modalDesc");
const modalFloorMeta = document.getElementById("modalFloorMeta");
const modalWing = document.getElementById("modalWing");
const modalStairs = document.getElementById("modalStairs");
const modalSetStart = document.getElementById("modalSetStart");
const modalSetDest = document.getElementById("modalSetDest");
const modalRouteFromEntrance = document.getElementById("modalRouteFromEntrance");

const confirmModalBackdrop = document.getElementById("confirmModalBackdrop");
const confirmModalTitle = document.getElementById("confirmModalTitle");
const confirmModalMessage = document.getElementById("confirmModalMessage");
const confirmModalConfirmBtn = document.getElementById("confirmModalConfirmBtn");
const confirmModalCancelBtn = document.getElementById("confirmModalCancelBtn");
const confirmModalCloseBtn = document.getElementById("confirmModalCloseBtn");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

const campusBroadcastBar = document.getElementById("campusBroadcastBar");
const broadcastText = document.getElementById("broadcastText");
const closeBroadcastBtn = document.getElementById("closeBroadcastBtn");

// Admin DOM references
const publicViewContainer = document.getElementById("publicViewContainer");
const adminPortalWrapper = document.getElementById("adminPortalWrapper");
const adminNavBtn = document.getElementById("adminNavBtn");
const adminNavText = document.getElementById("adminNavText");
const adminUserLabel = document.getElementById("adminUserLabel");
const mobileAdminBtn = document.getElementById("mobileAdminBtn");
const footerAdminLink = document.getElementById("footerAdminLink");
const adminExitBtn = document.getElementById("adminExitBtn");
const adminLogoutBtn = document.getElementById("adminLogoutBtn");

const adminLoginModal = document.getElementById("adminLoginModal");
const closeLoginModalBtn = document.getElementById("closeLoginModalBtn");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminUsername = document.getElementById("adminUsername");
const adminPassword = document.getElementById("adminPassword");
const adminLoginStatus = document.getElementById("adminLoginStatus");
const btnLoginSubmit = document.getElementById("btnLoginSubmit");

const adminNavItems = document.querySelectorAll(".admin-nav-item");
const adminTabPanes = document.querySelectorAll(".admin-tab-pane");

const btnQuickAddRoom = document.getElementById("btnQuickAddRoom");
const btnAddNewLocation = document.getElementById("btnAddNewLocation");
const adminRoomSearch = document.getElementById("adminRoomSearch");
const adminFloorFilter = document.getElementById("adminFloorFilter");
const adminCategoryFilter = document.getElementById("adminCategoryFilter");
const adminTableBody = document.getElementById("adminTableBody");
const adminPopularRoomsList = document.getElementById("adminPopularRoomsList");

const locationEditModalBackdrop = document.getElementById("locationEditModalBackdrop");
const closeLocationEditBtn = document.getElementById("closeLocationEditBtn");
const locationEditForm = document.getElementById("locationEditForm");
const editOriginalName = document.getElementById("editOriginalName");
const editModalHeading = document.getElementById("editModalHeading");
const editModalActionTitle = document.getElementById("editModalActionTitle");
const editModalIconPreview = document.getElementById("editModalIconPreview");
const editLocationName = document.getElementById("editLocationName");
const editLocationFloor = document.getElementById("editLocationFloor");
const editLocationCategory = document.getElementById("editLocationCategory");
const editLocationWing = document.getElementById("editLocationWing");
const editLocationDoorSide = document.getElementById("editLocationDoorSide");
const editLocationIcon = document.getElementById("editLocationIcon");
const editLocationDesc = document.getElementById("editLocationDesc");
const editLocationStatus = document.getElementById("editLocationStatus");
const editFormError = document.getElementById("editFormError");
const btnSaveLocation = document.getElementById("btnSaveLocation");
const btnCancelEditLocation = document.getElementById("btnCancelEditLocation");

const btnGoToSequence = document.getElementById("btnGoToSequence");
const btnResetClassSequence = document.getElementById("btnResetClassSequence");
const btnSaveClassSequence = document.getElementById("btnSaveClassSequence");
const adminSequenceSearch = document.getElementById("adminSequenceSearch");
const adminSequenceScope = document.getElementById("adminSequenceScope");
const btnSequenceAddClass = document.getElementById("btnSequenceAddClass");
const adminSequenceList = document.getElementById("adminSequenceList");

const noticeTextInput = document.getElementById("noticeTextInput");
const noticeCharHint = document.getElementById("noticeCharHint");
const noticeActiveCheck = document.getElementById("noticeActiveCheck");
const btnPublishNotice = document.getElementById("btnPublishNotice");
const adminNoticesList = document.getElementById("adminNoticesList");

const adminStatusSearch = document.getElementById("adminStatusSearch");
const adminStatusFloorFilter = document.getElementById("adminStatusFloorFilter");
const adminStatusStateFilter = document.getElementById("adminStatusStateFilter");
const adminStatusGrid = document.getElementById("adminStatusGrid");

const btnExportJson = document.getElementById("btnExportJson");
const btnImportJson = document.getElementById("btnImportJson");
const importJsonFileInput = document.getElementById("importJsonFileInput");
const btnResetDefaults = document.getElementById("btnResetDefaults");

// --- BRAND IMAGE FALLBACKS (Guarantees zero broken images offline) ---
function initBrandFallbacks() {
    document.querySelectorAll("img[data-brand-fallback]").forEach(img => {
        const type = img.dataset.brandFallback;
        const fallbackSrc = type === "emblem" ? FALLBACK_EMBLEM_SVG : FALLBACK_LOGO_SVG;
        img.addEventListener("error", () => {
            if (img.dataset.fallbackApplied === "true") return;
            img.dataset.fallbackApplied = "true";
            img.src = fallbackSrc;
        });
        if (img.complete && img.naturalWidth === 0) {
            img.dataset.fallbackApplied = "true";
            img.src = fallbackSrc;
        }
    });
}
initBrandFallbacks();

// --- TOAST (Race-condition safe) ---
function showToast(message, iconClass = "fa-circle-check") {
    if (!toast || !toastMessage) return;
    if (toastTimer) clearTimeout(toastTimer);

    toastMessage.textContent = message;
    const icon = toast.querySelector(".toast-icon");
    if (icon) icon.className = `fa-solid ${iconClass} toast-icon`;

    toast.classList.add("show");
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// --- CONFIRMATION DIALOG (Replaces native confirm) ---
function openConfirmDialog({ title, message, confirmLabel = "Confirm", isDanger = true }) {
    if (!confirmModalBackdrop) {
        return Promise.resolve(false);
    }
    lastFocusedElement = document.activeElement;
    if (confirmModalTitle) confirmModalTitle.textContent = title || "Confirm Action";
    if (confirmModalMessage) confirmModalMessage.textContent = message || "Are you sure?";
    if (confirmModalConfirmBtn) {
        confirmModalConfirmBtn.textContent = confirmLabel;
        confirmModalConfirmBtn.className = isDanger ? "admin-btn-danger" : "admin-btn-primary";
    }
    confirmModalBackdrop.classList.add("show");
    confirmModalBackdrop.setAttribute("aria-hidden", "false");
    setTimeout(() => confirmModalCancelBtn?.focus(), 20);

    return new Promise(resolve => {
        confirmResolver = resolve;
    });
}

function closeConfirmDialog(result) {
    if (confirmModalBackdrop) {
        confirmModalBackdrop.classList.remove("show");
        confirmModalBackdrop.setAttribute("aria-hidden", "true");
    }
    if (typeof confirmResolver === "function") {
        const resolver = confirmResolver;
        confirmResolver = null;
        resolver(Boolean(result));
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
}

confirmModalConfirmBtn?.addEventListener("click", () => closeConfirmDialog(true));
confirmModalCancelBtn?.addEventListener("click", () => closeConfirmDialog(false));
confirmModalCloseBtn?.addEventListener("click", () => closeConfirmDialog(false));
confirmModalBackdrop?.addEventListener("click", (e) => {
    if (e.target === confirmModalBackdrop) closeConfirmDialog(false);
});

// --- LOCATION LOOKUP ---
function findLocation(name) {
    if (!name) return null;
    const lower = name.toLowerCase().trim();
    return locations.find(loc => loc.name.toLowerCase().trim() === lower) || null;
}

function findFloorLocationBtn(locationName) {
    if (!locationName) return null;
    const cleanName = locationName.toLowerCase().trim();
    const allBtns = document.querySelectorAll(".floor-location[data-location]");
    for (let i = 0; i < allBtns.length; i++) {
        if ((allBtns[i].dataset.location || "").toLowerCase().trim() === cleanName) {
            return allBtns[i];
        }
    }
    return null;
}

// --- PERSISTENCE & FULL UI SYNC ---
function persistLocationsDatabase() {
    if (!safeStorageSet(STORAGE_KEYS.locations, JSON.stringify(locations))) {
        showToast("Could not save changes to browser storage.", "fa-triangle-exclamation");
    }
    syncMapRoomElements();
    updateMapStatusDots();
    populateSelects();
    refreshDirectoryView();
    updateHeroAndStats();
    updateDashboardKpis();
}

function updateHeroAndStats() {
    const total = locations.length;
    const groundCount = locations.filter(l => l.floor === "ground").length;
    const firstCount = locations.filter(l => l.floor === "first").length;
    const availableCount = locations.filter(l => !l.status || l.status === "available").length;
    const occupiedCount = locations.filter(l => l.status === "occupied").length;

    const elStat = document.getElementById("statRoomCount");
    const elHeroCount = document.getElementById("heroRoomCount");
    const elGroundMeta = document.getElementById("previewGroundMeta");
    const elFirstMeta = document.getElementById("previewFirstMeta");
    const elAvail = document.getElementById("previewAvailCount");
    const elOcc = document.getElementById("previewOccupiedCount");

    if (elStat) elStat.textContent = String(total);
    if (elHeroCount) elHeroCount.textContent = String(total);
    if (elGroundMeta) elGroundMeta.textContent = `${groundCount} mapped spaces \u2022 Admin, Labs, Entry`;
    if (elFirstMeta) elFirstMeta.textContent = `${firstCount} mapped spaces \u2022 CS/AIML, Exam, Lift`;
    if (elAvail) elAvail.textContent = String(availableCount);
    if (elOcc) elOcc.textContent = String(occupiedCount);
}

// --- THEME TOGGLE ---
function applyThemeUI(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    if (themeToggle) {
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggle.innerHTML = isDark
            ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
            : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
    }
}

function initTheme() {
    const saved = safeStorageGet(STORAGE_KEYS.theme);
    applyThemeUI(saved === "dark");
}

themeToggle?.addEventListener("click", () => {
    const nextIsDark = !document.body.classList.contains("dark-mode");
    safeStorageSet(STORAGE_KEYS.theme, nextIsDark ? "dark" : "light");
    applyThemeUI(nextIsDark);
    showToast(nextIsDark ? "Dark mode enabled" : "Light mode enabled", nextIsDark ? "fa-moon" : "fa-sun");
});
initTheme();

// --- CAMPUS BROADCAST BAR ---
function updateBroadcastBanner() {
    const activeNotice = campusNotices.find(n => n.isActive);
    if (activeNotice && campusBroadcastBar && broadcastText) {
        broadcastText.textContent = activeNotice.text;
        campusBroadcastBar.style.display = "block";
    } else if (campusBroadcastBar) {
        campusBroadcastBar.style.display = "none";
    }
}
updateBroadcastBanner();

closeBroadcastBtn?.addEventListener("click", () => {
    if (campusBroadcastBar) campusBroadcastBar.style.display = "none";
});

function persistCampusNotices() {
    safeStorageSet(STORAGE_KEYS.notices, JSON.stringify(campusNotices));
    updateBroadcastBanner();
    renderAdminNoticesList();
}

// --- FLOOR SWITCHING ---
function switchFloor(floorName, isAutoSwitched = false) {
    if (!VALID_FLOORS.includes(floorName)) return;
    state.currentFloor = floorName;

    floorButtons.forEach(button => {
        const isActive = button.dataset.floor === floorName;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-selected", String(isActive));
    });

    floorMaps.forEach(map => {
        map.classList.toggle("active-floor", map.dataset.floor === floorName);
    });

    if (state.activeRoute && state.activeRoute.isCrossFloor) {
        legTabGround?.classList.toggle("active", floorName === "ground");
        legTabFirst?.classList.toggle("active", floorName === "first");
    }

    applyZoom();
    renderRouteForCurrentFloor();

    if (!isAutoSwitched) {
        showToast(`Switched to ${getFloorLabel(floorName)}`, "fa-layer-group");
    }
}

floorButtons.forEach(button => {
    button.addEventListener("click", () => switchFloor(button.dataset.floor));
});

legTabGround?.addEventListener("click", () => switchFloor("ground"));
legTabFirst?.addEventListener("click", () => switchFloor("first"));

// Hero preview floor jump buttons
document.querySelectorAll("[data-jump-floor]").forEach(btn => {
    btn.addEventListener("click", () => {
        const targetFloor = btn.dataset.jumpFloor;
        switchFloor(targetFloor, true);
        document.getElementById("map")?.scrollIntoView({ behavior: "smooth" });
    });
});

// --- POPULATE ROUTE DROPDOWNS (Preserves selections!) ---
function populateSelects() {
    if (!startSelect || !destinationSelect) return;

    const prevStart = startSelect.value;
    const prevDest = destinationSelect.value;

    startSelect.innerHTML = '<option value="">Choose starting point...</option>';
    destinationSelect.innerHTML = '<option value="">Choose destination...</option>';

    const groundGroupStart = document.createElement("optgroup");
    groundGroupStart.label = "Ground Floor (Level 00)";
    const firstGroupStart = document.createElement("optgroup");
    firstGroupStart.label = "First Floor (Level 01)";

    const groundGroupDest = document.createElement("optgroup");
    groundGroupDest.label = "Ground Floor (Level 00)";
    const firstGroupDest = document.createElement("optgroup");
    firstGroupDest.label = "First Floor (Level 01)";

    const sorted = [...locations].sort((a, b) => a.name.localeCompare(b.name));

    sorted.forEach(loc => {
        const tag = loc.floor === "ground" ? "L00" : "L01";
        const optStart = document.createElement("option");
        optStart.value = loc.name;
        optStart.textContent = `${loc.name} (${tag})`;

        const optDest = document.createElement("option");
        optDest.value = loc.name;
        optDest.textContent = `${loc.name} (${tag})`;

        if (loc.floor === "ground") {
            groundGroupStart.appendChild(optStart);
            groundGroupDest.appendChild(optDest);
        } else {
            firstGroupStart.appendChild(optStart);
            firstGroupDest.appendChild(optDest);
        }
    });

    startSelect.appendChild(groundGroupStart);
    startSelect.appendChild(firstGroupStart);
    destinationSelect.appendChild(groundGroupDest);
    destinationSelect.appendChild(firstGroupDest);

    if (prevStart && findLocation(prevStart)) startSelect.value = prevStart;
    if (prevDest && findLocation(prevDest)) destinationSelect.value = prevDest;
}

// --- MAP ROOM ELEMENT SYNC (Supports floor reassignment & safe DOM) ---
function createRoomButtonElement(loc, index) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "floor-location custom-added-room";
    btn.dataset.location = loc.name;
    btn.dataset.category = loc.category || "classroom";

    // Place dynamically added rooms along the appropriate wing perimeter
    const slot = (index % 6);
    if ((loc.wing || "").includes("North")) {
        btn.style.top = "11%";
        btn.style.left = `${14 + slot * 12}%`;
    } else if ((loc.wing || "").includes("South")) {
        btn.style.bottom = "11%";
        btn.style.left = `${14 + slot * 12}%`;
    } else if ((loc.wing || "").includes("West")) {
        btn.style.left = "2%";
        btn.style.top = `${20 + slot * 11}%`;
    } else if ((loc.wing || "").includes("East")) {
        btn.style.right = "2%";
        btn.style.top = `${20 + slot * 11}%`;
    } else {
        btn.style.left = `${30 + slot * 10}%`;
        btn.style.top = "30%";
    }

    const dot = document.createElement("span");
    dot.className = `status-dot ${loc.status || "available"}`;
    dot.setAttribute("aria-hidden", "true");

    const icon = document.createElement("i");
    icon.className = `fa-solid ${sanitizeIconClass(loc.icon)}`;
    icon.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.textContent = loc.name;

    btn.append(dot, icon, label);
    btn.addEventListener("click", (e) => {
        if (didDragMap) return;
        e.stopPropagation();
        const currentLoc = findLocation(btn.dataset.location);
        if (currentLoc) openLocationModal(currentLoc);
    });
    return btn;
}

function syncMapRoomElements() {
    const groundContainer = document.getElementById("groundInteractiveFloor");
    const firstContainer = document.getElementById("firstInteractiveFloor");
    if (!groundContainer || !firstContainer) return;

    locations.forEach((loc, index) => {
        const targetContainer = loc.floor === "first" ? firstContainer : groundContainer;
        let btn = findFloorLocationBtn(loc.name);

        if (!btn) {
            btn = createRoomButtonElement(loc, index);
            targetContainer.appendChild(btn);
        } else {
            // Move marker to the correct floor container if floor was edited
            if (btn.parentElement !== targetContainer) {
                targetContainer.appendChild(btn);
            }
            const labelSpan = btn.querySelector("span:not(.status-dot)");
            if (labelSpan) labelSpan.textContent = loc.name;
            const iconEl = btn.querySelector("i");
            if (iconEl) iconEl.className = `fa-solid ${sanitizeIconClass(loc.icon)}`;
            btn.dataset.category = loc.category || "classroom";
            btn.style.display = "";
        }
    });

    document.querySelectorAll(".floor-location[data-location]").forEach(btn => {
        const exists = Boolean(findLocation(btn.dataset.location));
        if (!exists) {
            if (btn.classList.contains("custom-added-room")) {
                btn.remove();
            } else {
                btn.style.display = "none";
            }
        }
    });
}

function updateMapStatusDots() {
    locations.forEach(loc => {
        const btn = findFloorLocationBtn(loc.name);
        if (!btn) return;
        let dot = btn.querySelector(".status-dot");
        if (!dot) {
            dot = document.createElement("span");
            dot.className = "status-dot";
            dot.setAttribute("aria-hidden", "true");
            btn.prepend(dot);
        }
        const safeStatus = VALID_STATUSES.includes(loc.status) ? loc.status : "available";
        dot.className = `status-dot ${safeStatus}`;
        btn.dataset.status = safeStatus;
    });
}

// --- DIRECTORY ---
function getDirectoryFilterState() {
    const category = document.querySelector(".location-filter-btn.active")?.dataset.filter || "all";
    const floor = directoryFloorFilter ? directoryFloorFilter.value : "all";
    const search = directorySearchInput ? directorySearchInput.value : "";
    return { category, floor, search };
}

function refreshDirectoryView() {
    const { category, floor, search } = getDirectoryFilterState();
    renderDirectory(category, search, floor);
}

function renderDirectory(filterCategory = "all", searchQuery = "", floorFilter = "all") {
    if (!locationGrid) return;
    locationGrid.innerHTML = "";

    const query = searchQuery.toLowerCase().trim();
    const hasActiveFilters = filterCategory !== "all" || floorFilter !== "all" || Boolean(query);
    if (directoryClearBtn) directoryClearBtn.hidden = !hasActiveFilters;

    const filtered = locations.filter(loc => {
        const matchesCategory =
            filterCategory === "all" ||
            loc.category === filterCategory ||
            (filterCategory === "stairs" && loc.category === "stairs");

        const matchesFloor = floorFilter === "all" || loc.floor === floorFilter;

        const floorSearchTerms = loc.floor === "ground" ? "ground floor level 00 l00" : "first floor level 01 l01";
        const matchesSearch =
            !query ||
            loc.name.toLowerCase().includes(query) ||
            loc.desc.toLowerCase().includes(query) ||
            loc.wing.toLowerCase().includes(query) ||
            loc.category.toLowerCase().includes(query) ||
            floorSearchTerms.includes(query);

        return matchesCategory && matchesFloor && matchesSearch;
    });

    if (directoryCount) {
        directoryCount.textContent = `Showing ${filtered.length} of ${locations.length} locations`;
    }

    if (filtered.length === 0) {
        const emptyDiv = document.createElement("div");
        emptyDiv.className = "directory-empty-state";
        emptyDiv.innerHTML = `
            <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            <h4>No matching locations found</h4>
            <p>Try a different room name, wing, or clear your active filters.</p>
            <button type="button" class="admin-btn-secondary" id="emptyClearFiltersBtn">
                <i class="fa-solid fa-filter-circle-xmark" aria-hidden="true"></i> Clear Filters
            </button>
        `;
        emptyDiv.querySelector("#emptyClearFiltersBtn")?.addEventListener("click", clearDirectoryFilters);
        locationGrid.appendChild(emptyDiv);
        return;
    }

    filtered.forEach(loc => {
        const card = document.createElement("article");
        card.className = "location-card";

        const floorBadgeClass = loc.floor === "ground" ? "tag-ground" : "tag-first";
        const floorText = loc.floor === "ground" ? "Ground (L00)" : "First (L01)";
        const statusClass = loc.status === "occupied" ? "occupied" : (loc.status === "maintenance" ? "maintenance" : "");
        const statusText = getStatusLabel(loc.status);

        card.innerHTML = `
            <div class="location-card-top">
                <div class="location-card-icon" aria-hidden="true">
                    <i class="fa-solid ${sanitizeIconClass(loc.icon)}"></i>
                </div>
                <div class="location-card-content">
                    <div class="card-tags">
                        <span class="card-tag ${floorBadgeClass}">${escapeHtml(floorText)}</span>
                        <span class="card-tag tag-cat">${escapeHtml(loc.category.toUpperCase())}</span>
                        <span class="status-badge-inline ${statusClass}">${escapeHtml(statusText)}</span>
                    </div>
                    <h3>${escapeHtml(loc.name)}</h3>
                    <p>${escapeHtml(loc.desc)}</p>
                </div>
            </div>
            <div class="location-card-actions">
                <button type="button" class="dir-action-btn" data-action="details">
                    <i class="fa-solid fa-circle-info" aria-hidden="true"></i> Details
                </button>
                <button type="button" class="dir-action-btn primary" data-action="navigate">
                    <i class="fa-solid fa-diamond-turn-right" aria-hidden="true"></i> Navigate
                </button>
            </div>
        `;

        card.querySelector('[data-action="details"]')?.addEventListener("click", () => {
            openLocationModal(loc);
        });

        card.querySelector('[data-action="navigate"]')?.addEventListener("click", () => {
            if (startSelect && !startSelect.value && findLocation("Main Entrance") && loc.name !== "Main Entrance") {
                startSelect.value = "Main Entrance";
            }
            if (destinationSelect) destinationSelect.value = loc.name;
            if (startSelect && startSelect.value && startSelect.value !== loc.name) {
                calculateRoute();
            } else {
                highlightRoom(loc.name);
                document.getElementById("map")?.scrollIntoView({ behavior: "smooth" });
            }
        });

        locationGrid.appendChild(card);
    });
}

function clearDirectoryFilters() {
    if (directorySearchInput) directorySearchInput.value = "";
    if (directoryFloorFilter) directoryFloorFilter.value = "all";
    filterButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.filter === "all"));
    renderDirectory("all", "", "all");
}

directorySearchInput?.addEventListener("input", refreshDirectoryView);
directoryFloorFilter?.addEventListener("change", refreshDirectoryView);
directoryClearBtn?.addEventListener("click", clearDirectoryFilters);

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        refreshDirectoryView();
    });
});

// --- ROOM DETAILS MODAL ---
function openLocationModal(loc) {
    if (!loc || !roomModalBackdrop) return;
    lastFocusedElement = document.activeElement;
    activeModalLocation = loc;
    recordRoomView(loc.name);

    if (modalName) modalName.textContent = loc.name;
    if (modalDesc) modalDesc.textContent = loc.desc;
    if (modalCategory) modalCategory.textContent = loc.category.toUpperCase();
    if (modalFloor) modalFloor.textContent = loc.floor === "ground" ? "Ground Floor" : "First Floor";
    if (modalFloorMeta) modalFloorMeta.textContent = getFloorLabel(loc.floor);
    if (modalWing) modalWing.textContent = loc.wing || "Campus Wing";
    if (modalStairs) modalStairs.textContent = loc.nearestStairs || "West Stairs";

    if (modalStatusBadge) {
        const statusText = loc.status === "occupied"
            ? "In Class / Busy"
            : (loc.status === "maintenance" ? "Under Maintenance" : "Available / Open");
        modalStatusBadge.textContent = statusText;
        modalStatusBadge.className = `modal-tag status-badge-inline ${loc.status || "available"}`;
    }

    if (modalIcon) {
        modalIcon.innerHTML = `<i class="fa-solid ${sanitizeIconClass(loc.icon)}" aria-hidden="true"></i>`;
    }

    roomModalBackdrop.classList.add("show");
    roomModalBackdrop.setAttribute("aria-hidden", "false");
    setTimeout(() => modalCloseBtn?.focus(), 20);
}

function closeLocationModal() {
    if (!roomModalBackdrop) return;
    roomModalBackdrop.classList.remove("show");
    roomModalBackdrop.setAttribute("aria-hidden", "true");
    activeModalLocation = null;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
}

modalCloseBtn?.addEventListener("click", closeLocationModal);
roomModalBackdrop?.addEventListener("click", (e) => {
    if (e.target === roomModalBackdrop) closeLocationModal();
});

modalSetStart?.addEventListener("click", () => {
    if (!activeModalLocation || !startSelect) return;
    const loc = activeModalLocation;
    startSelect.value = loc.name;
    closeLocationModal();
    highlightRoom(loc.name);
    showToast(`Starting point set to ${loc.name}`);
    if (destinationSelect?.value && destinationSelect.value !== loc.name) {
        calculateRoute();
    }
});

modalSetDest?.addEventListener("click", () => {
    if (!activeModalLocation || !destinationSelect) return;
    const loc = activeModalLocation;
    destinationSelect.value = loc.name;
    closeLocationModal();
    highlightRoom(loc.name);
    showToast(`Destination set to ${loc.name}`);
    if (startSelect?.value && startSelect.value !== loc.name) {
        calculateRoute();
    }
});

modalRouteFromEntrance?.addEventListener("click", () => {
    if (!activeModalLocation) return;
    const loc = activeModalLocation;
    if (!findLocation("Main Entrance")) {
        showToast("Main Entrance is not currently in the map database.", "fa-circle-exclamation");
        return;
    }
    if (loc.name === "Main Entrance") {
        showToast("You are already at Main Entrance.", "fa-circle-exclamation");
        return;
    }
    if (startSelect) startSelect.value = "Main Entrance";
    if (destinationSelect) destinationSelect.value = loc.name;
    closeLocationModal();
    calculateRoute();
});

// --- MAP HIGHLIGHT & MARKER CLICKS ---
function highlightRoom(locationName) {
    const loc = findLocation(locationName);
    if (!loc) return;

    switchFloor(loc.floor, true);

    setTimeout(() => {
        document.querySelectorAll(".floor-location").forEach(el => el.classList.remove("active"));
        const targetEl = findFloorLocationBtn(loc.name);
        if (targetEl) {
            targetEl.classList.add("active");
            targetEl.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
        }
    }, 80);
}

document.querySelectorAll(".floor-location[data-location]").forEach(btn => {
    btn.addEventListener("click", (e) => {
        if (didDragMap) return;
        e.stopPropagation();
        const loc = findLocation(btn.dataset.location);
        if (loc) openLocationModal(loc);
    });
});

// --- HERO SEARCH & KEYBOARD-ACCESSIBLE AUTOCOMPLETE ---
function closeSuggestions() {
    if (!suggestions) return;
    suggestions.style.display = "none";
    suggestionActiveIndex = -1;
    searchInput?.setAttribute("aria-expanded", "false");
}

function updateSuggestionHighlight() {
    if (!suggestions) return;
    const items = suggestions.querySelectorAll(".suggestion-item[data-location]");
    items.forEach((el, idx) => {
        el.classList.toggle("highlighted", idx === suggestionActiveIndex);
        if (idx === suggestionActiveIndex) {
            el.setAttribute("aria-selected", "true");
            el.scrollIntoView({ block: "nearest" });
        } else {
            el.setAttribute("aria-selected", "false");
        }
    });
}

function renderSuggestions(query) {
    if (!suggestions) return;
    const clean = query.toLowerCase().trim();
    if (clearBtn) clearBtn.hidden = !query;

    if (!clean) {
        currentSuggestions = [];
        closeSuggestions();
        return;
    }

    const matches = locations.filter(loc =>
        loc.name.toLowerCase().includes(clean) ||
        loc.desc.toLowerCase().includes(clean) ||
        loc.wing.toLowerCase().includes(clean) ||
        loc.category.toLowerCase().includes(clean)
    ).slice(0, 8);

    currentSuggestions = matches;
    suggestionActiveIndex = -1;

    if (matches.length === 0) {
        suggestions.innerHTML = `
            <div class="suggestion-item" role="option" aria-selected="false">
                <div class="suggestion-icon-wrap" aria-hidden="true"><i class="fa-solid fa-circle-question"></i></div>
                <div class="suggestion-text">
                    <strong>No locations matching &ldquo;${escapeHtml(clean)}&rdquo;</strong>
                    <small>Try searching for Lab, Classroom, Admin, Stairs, or Lift</small>
                </div>
            </div>
        `;
        suggestions.style.display = "block";
        searchInput?.setAttribute("aria-expanded", "true");
        return;
    }

    suggestions.innerHTML = matches.map(loc => {
        const floorText = loc.floor === "ground" ? "Ground (L00)" : "First (L01)";
        return `
            <div class="suggestion-item" role="option" aria-selected="false" data-location="${escapeHtml(loc.name)}">
                <div class="suggestion-icon-wrap" aria-hidden="true"><i class="fa-solid ${sanitizeIconClass(loc.icon)}"></i></div>
                <div class="suggestion-text">
                    <strong>${escapeHtml(loc.name)}</strong>
                    <small>${escapeHtml(floorText)} &bull; ${escapeHtml(loc.wing)}</small>
                </div>
                <span class="suggestion-badge">${escapeHtml(loc.category.toUpperCase())}</span>
            </div>
        `;
    }).join("");

    suggestions.style.display = "block";
    searchInput?.setAttribute("aria-expanded", "true");

    suggestions.querySelectorAll(".suggestion-item[data-location]").forEach(item => {
        item.addEventListener("click", () => {
            const loc = findLocation(item.dataset.location);
            if (searchInput) searchInput.value = item.dataset.location;
            closeSuggestions();
            if (loc) openLocationModal(loc);
        });
    });
}

searchInput?.addEventListener("input", (e) => renderSuggestions(e.target.value));
searchInput?.addEventListener("keydown", (e) => {
    if (!suggestions || suggestions.style.display === "none") return;
    if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentSuggestions.length > 0) {
            suggestionActiveIndex = (suggestionActiveIndex + 1) % currentSuggestions.length;
            updateSuggestionHighlight();
        }
    } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentSuggestions.length > 0) {
            suggestionActiveIndex = (suggestionActiveIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
            updateSuggestionHighlight();
        }
    } else if (e.key === "Enter") {
        if (suggestionActiveIndex >= 0 && currentSuggestions[suggestionActiveIndex]) {
            e.preventDefault();
            const loc = currentSuggestions[suggestionActiveIndex];
            searchInput.value = loc.name;
            closeSuggestions();
            openLocationModal(loc);
        }
    } else if (e.key === "Escape") {
        closeSuggestions();
    }
});

clearBtn?.addEventListener("click", () => {
    if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
    }
    clearBtn.hidden = true;
    closeSuggestions();
});

// Hero popular tags
document.querySelectorAll(".quick-tag[data-target]").forEach(tag => {
    tag.addEventListener("click", () => {
        const loc = findLocation(tag.dataset.target);
        if (loc) {
            document.getElementById("map")?.scrollIntoView({ behavior: "smooth" });
            highlightRoom(loc.name);
            openLocationModal(loc);
        }
    });
});

// Route preset buttons
document.querySelectorAll(".preset-btn[data-start]").forEach(btn => {
    btn.addEventListener("click", () => {
        if (startSelect) startSelect.value = btn.dataset.start;
        if (destinationSelect) destinationSelect.value = btn.dataset.dest;
        calculateRoute();
    });
});

// Footer quick-nav links (replaces inline onclick)
document.querySelectorAll("[data-quick-nav]").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const loc = findLocation(link.dataset.quickNav);
        if (!loc) return;
        document.getElementById("map")?.scrollIntoView({ behavior: "smooth" });
        highlightRoom(loc.name);
        openLocationModal(loc);
    });
});

/* ==========================================
   CORRIDOR GEOMETRY & DIJKSTRA PATHFINDING ENGINE
========================================== */

// Computes center in UNSCALED coordinates of floorContainer (safe at any zoom & transform!)
function getUnscaledCenter(element, floorContainer) {
    const elRect = element.getBoundingClientRect();
    const contRect = floorContainer.getBoundingClientRect();
    const baseW = floorContainer.offsetWidth || contRect.width || 1;
    const baseH = floorContainer.offsetHeight || contRect.height || 1;
    const scaleX = contRect.width / baseW || 1;
    const scaleY = contRect.height / baseH || 1;

    return {
        x: (elRect.left - contRect.left + elRect.width / 2) / scaleX,
        y: (elRect.top - contRect.top + elRect.height / 2) / scaleY
    };
}

// Measures real rendered corridor DOM centerlines inside a floor canvas
function getFloorCorridorLines(floorContainer) {
    const w = floorContainer.offsetWidth || 960;
    const h = floorContainer.offsetHeight || 680;
    const northEl = floorContainer.querySelector(".hallway-north");
    const southEl = floorContainer.querySelector(".hallway-south");
    const westEl = floorContainer.querySelector(".hallway-west");
    const eastEl = floorContainer.querySelector(".hallway-east");

    // Fallback ratios match style.css if floor is hidden (offsetWidth === 0)
    if (!floorContainer.offsetWidth || !northEl || !southEl || !westEl || !eastEl) {
        return {
            w: 960,
            h: 680,
            northY: 680 * 0.175 + 18,
            southY: 680 * 0.825 - 18,
            westX: 960 * 0.13 + 18,
            eastX: 960 * 0.87 - 18
        };
    }

    return {
        w,
        h,
        northY: getUnscaledCenter(northEl, floorContainer).y,
        southY: getUnscaledCenter(southEl, floorContainer).y,
        westX: getUnscaledCenter(westEl, floorContainer).x,
        eastX: getUnscaledCenter(eastEl, floorContainer).x
    };
}

function getDoorAnchor(pos, loc, lines) {
    const side = loc?.doorSide;
    if (side === "north") return { x: clamp(pos.x, lines.westX, lines.eastX), y: lines.northY, hall: "north" };
    if (side === "south") return { x: clamp(pos.x, lines.westX, lines.eastX), y: lines.southY, hall: "south" };
    if (side === "west") return { x: lines.westX, y: clamp(pos.y, lines.northY, lines.southY), hall: "west" };
    if (side === "east") return { x: lines.eastX, y: clamp(pos.y, lines.northY, lines.southY), hall: "east" };
    if (side === "center") {
        // Connect central rooms (Lift, IT Lab, MMS Hall) to nearest corridor cleanly
        const dists = [
            { hall: "north", x: clamp(pos.x, lines.westX, lines.eastX), y: lines.northY, d: Math.abs(pos.y - lines.northY) },
            { hall: "south", x: clamp(pos.x, lines.westX, lines.eastX), y: lines.southY, d: Math.abs(pos.y - lines.southY) },
            { hall: "west", x: lines.westX, y: clamp(pos.y, lines.northY, lines.southY), d: Math.abs(pos.x - lines.westX) },
            { hall: "east", x: lines.eastX, y: clamp(pos.y, lines.northY, lines.southY), d: Math.abs(pos.x - lines.eastX) }
        ];
        dists.sort((a, b) => a.d - b.d);
        return { x: dists[0].x, y: dists[0].y, hall: dists[0].hall };
    }

    // Fallback to nearest corridor edge
    const dNorth = Math.abs(pos.y - lines.northY);
    const dSouth = Math.abs(pos.y - lines.southY);
    const dWest = Math.abs(pos.x - lines.westX);
    const dEast = Math.abs(pos.x - lines.eastX);
    const m = Math.min(dNorth, dSouth, dWest, dEast);
    if (m === dNorth) return { x: clamp(pos.x, lines.westX, lines.eastX), y: lines.northY, hall: "north" };
    if (m === dSouth) return { x: clamp(pos.x, lines.westX, lines.eastX), y: lines.southY, hall: "south" };
    if (m === dWest) return { x: lines.westX, y: clamp(pos.y, lines.northY, lines.southY), hall: "west" };
    return { x: lines.eastX, y: clamp(pos.y, lines.northY, lines.southY), hall: "east" };
}

function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
}

function dist(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
}

function polylineLength(points) {
    let total = 0;
    for (let i = 1; i < points.length; i++) {
        total += dist(points[i - 1], points[i]);
    }
    return total;
}

function deduplicatePoints(points) {
    const out = [];
    for (const pt of points) {
        if (out.length === 0 || dist(out[out.length - 1], pt) > 0.8) {
            out.push(pt);
        }
    }
    return out;
}

// Builds a weighted corridor-ring graph and runs Dijkstra for exact shortest hallway path
function computeFloorCorridorPath(startPos, endPos, startLoc, endLoc, floorContainer) {
    const lines = getFloorCorridorLines(floorContainer);
    const sDoor = getDoorAnchor(startPos, startLoc, lines);
    const eDoor = getDoorAnchor(endPos, endLoc, lines);

    const nodes = {
        NW: { x: lines.westX, y: lines.northY },
        NE: { x: lines.eastX, y: lines.northY },
        SW: { x: lines.westX, y: lines.southY },
        SE: { x: lines.eastX, y: lines.southY },
        S: { x: sDoor.x, y: sDoor.y },
        E: { x: eDoor.x, y: eDoor.y }
    };

    const adj = {};
    Object.keys(nodes).forEach(k => { adj[k] = []; });

    function addEdge(a, b) {
        const w = dist(nodes[a], nodes[b]);
        adj[a].push({ to: b, w });
        adj[b].push({ to: a, w });
    }

    // Group points along each corridor side in sorted order
    const sides = {
        north: [{ id: "NW", pos: lines.westX }, { id: "NE", pos: lines.eastX }],
        south: [{ id: "SW", pos: lines.westX }, { id: "SE", pos: lines.eastX }],
        west: [{ id: "NW", pos: lines.northY }, { id: "SW", pos: lines.southY }],
        east: [{ id: "NE", pos: lines.northY }, { id: "SE", pos: lines.southY }]
    };

    sides[sDoor.hall].push({
        id: "S",
        pos: (sDoor.hall === "north" || sDoor.hall === "south") ? sDoor.x : sDoor.y
    });
    sides[eDoor.hall].push({
        id: "E",
        pos: (eDoor.hall === "north" || eDoor.hall === "south") ? eDoor.x : eDoor.y
    });

    Object.values(sides).forEach(list => {
        list.sort((a, b) => a.pos - b.pos);
        for (let i = 1; i < list.length; i++) {
            addEdge(list[i - 1].id, list[i].id);
        }
    });

    // Dijkstra shortest path from S to E
    const d = {};
    const prev = {};
    const unvisited = new Set(Object.keys(nodes));
    unvisited.forEach(k => { d[k] = Infinity; });
    d.S = 0;

    while (unvisited.size > 0) {
        let u = null;
        let best = Infinity;
        unvisited.forEach(k => {
            if (d[k] < best) {
                best = d[k];
                u = k;
            }
        });
        if (!u || u === "E") break;
        unvisited.delete(u);

        adj[u].forEach(edge => {
            if (!unvisited.has(edge.to)) return;
            const alt = d[u] + edge.w;
            if (alt < d[edge.to]) {
                d[edge.to] = alt;
                prev[edge.to] = u;
            }
        });
    }

    const corridorNodes = [];
    let curr = "E";
    while (curr) {
        corridorNodes.unshift(nodes[curr]);
        if (curr === "S") break;
        curr = prev[curr];
    }

    const fullPoints = deduplicatePoints([startPos, ...corridorNodes, endPos]);
    return {
        points: fullPoints,
        lengthPx: polylineLength(fullPoints)
    };
}

// Measures a single floor leg even when that floor tab is currently hidden
function measureFloorLeg(startName, destName, floorName) {
    const floorContainer = document.getElementById(floorName === "ground" ? "groundInteractiveFloor" : "firstInteractiveFloor");
    const floorMap = document.getElementById(floorName === "ground" ? "floorMapGround" : "floorMapFirst");
    if (!floorContainer || !floorMap) return null;

    const wasHidden = !floorMap.classList.contains("active-floor");
    let prevVisibility = "";
    let prevPosition = "";
    if (wasHidden) {
        prevVisibility = floorMap.style.visibility;
        prevPosition = floorMap.style.position;
        floorMap.style.visibility = "hidden";
        floorMap.style.position = "absolute";
        floorMap.classList.add("active-floor");
    }

    let result = null;
    try {
        const startEl = findFloorLocationBtn(startName);
        const destEl = findFloorLocationBtn(destName);
        if (startEl && destEl) {
            const startPos = getUnscaledCenter(startEl, floorContainer);
            const endPos = getUnscaledCenter(destEl, floorContainer);
            result = computeFloorCorridorPath(startPos, endPos, findLocation(startName), findLocation(destName), floorContainer);
        }
    } finally {
        if (wasHidden) {
            floorMap.classList.remove("active-floor");
            floorMap.style.visibility = prevVisibility;
            floorMap.style.position = prevPosition;
        }
    }
    return result;
}

function generateSvgPathData(points) {
    if (!points || points.length < 2) return "";
    return points.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" ");
}

// --- RENDER SVG ROUTE ---
function drawSingleFloorRoute(startName, destName, floorName) {
    const floorContainer = document.getElementById(floorName === "ground" ? "groundInteractiveFloor" : "firstInteractiveFloor");
    const svg = document.getElementById(floorName === "ground" ? "svgGround" : "svgFirst");
    if (!floorContainer || !svg) return null;
    svg.innerHTML = "";

    const startEl = findFloorLocationBtn(startName);
    const destEl = findFloorLocationBtn(destName);
    if (!startEl || !destEl || startEl.parentElement !== floorContainer || destEl.parentElement !== floorContainer) {
        return null;
    }

    const startPos = getUnscaledCenter(startEl, floorContainer);
    const endPos = getUnscaledCenter(destEl, floorContainer);
    const { points, lengthPx } = computeFloorCorridorPath(
        startPos,
        endPos,
        findLocation(startName),
        findLocation(destName),
        floorContainer
    );
    const pathD = generateSvgPathData(points);
    if (!pathD) return null;

    const bgPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    bgPath.setAttribute("d", pathD);
    bgPath.setAttribute("class", "route-path-background");
    svg.appendChild(bgPath);

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", pathD);
    path.setAttribute("class", "route-path visible");
    svg.appendChild(path);

    points.slice(1, -1).forEach(pt => {
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", pt.x.toFixed(1));
        circle.setAttribute("cy", pt.y.toFixed(1));
        circle.setAttribute("r", "4.5");
        circle.setAttribute("class", "route-beacon");
        svg.appendChild(circle);
    });

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
        const walkingDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        walkingDot.setAttribute("r", "6");
        walkingDot.setAttribute("fill", "#2563EB");
        walkingDot.setAttribute("stroke", "#FFFFFF");
        walkingDot.setAttribute("stroke-width", "2");

        const animateMotion = document.createElementNS("http://www.w3.org/2000/svg", "animateMotion");
        animateMotion.setAttribute("path", pathD);
        animateMotion.setAttribute("dur", `${Math.max(2.5, Math.min(6, lengthPx / 160)).toFixed(1)}s`);
        animateMotion.setAttribute("repeatCount", "indefinite");
        walkingDot.appendChild(animateMotion);
        svg.appendChild(walkingDot);
    }

    return lengthPx;
}

function clearSvgRoutes() {
    const svgG = document.getElementById("svgGround");
    const svgF = document.getElementById("svgFirst");
    if (svgG) svgG.innerHTML = "";
    if (svgF) svgF.innerHTML = "";
}

function clearLocationHighlights() {
    document.querySelectorAll(".floor-location").forEach(el => {
        el.classList.remove("active", "route-start", "route-destination", "route-active");
    });
}

function renderRouteForCurrentFloor() {
    if (!state.activeRoute) return;

    clearSvgRoutes();
    clearLocationHighlights();

    const { start, destination, isCrossFloor, transferStairs } = state.activeRoute;

    if (!isCrossFloor) {
        if (state.currentFloor === start.floor) {
            findFloorLocationBtn(start.name)?.classList.add("route-start");
            findFloorLocationBtn(destination.name)?.classList.add("route-destination");
            drawSingleFloorRoute(start.name, destination.name, start.floor);
        }
        return;
    }

    if (state.currentFloor === start.floor) {
        findFloorLocationBtn(start.name)?.classList.add("route-start");
        findFloorLocationBtn(transferStairs.startFloorNode)?.classList.add("route-active");
        if (start.name !== transferStairs.startFloorNode) {
            drawSingleFloorRoute(start.name, transferStairs.startFloorNode, start.floor);
        }
    } else if (state.currentFloor === destination.floor) {
        findFloorLocationBtn(transferStairs.destFloorNode)?.classList.add("route-active");
        findFloorLocationBtn(destination.name)?.classList.add("route-destination");
        if (transferStairs.destFloorNode !== destination.name) {
            drawSingleFloorRoute(transferStairs.destFloorNode, destination.name, destination.floor);
        }
    }
}

// --- MAIN ROUTE CALCULATION (Compares both staircases mathematically!) ---
function chooseBestFloorTransition(start, dest, isAccessible) {
    const westGround = "Ground Floor Stairs Left";
    const westFirst = "First Floor Stairs Top";
    const eastGround = "Ground Floor Stairs Right";
    const eastFirst = "First Floor Stairs Right";
    const liftFirst = "Lift";

    if (isAccessible && findLocation(liftFirst) && findLocation(westGround)) {
        const gNode = start.floor === "ground" ? westGround : liftFirst;
        const fNode = start.floor === "ground" ? liftFirst : westGround;
        const leg1 = start.name === gNode ? { lengthPx: 0 } : measureFloorLeg(start.name, gNode, start.floor);
        const leg2 = fNode === dest.name ? { lengthPx: 0 } : measureFloorLeg(fNode, dest.name, dest.floor);
        return {
            startFloorNode: gNode,
            destFloorNode: fNode,
            label: "Elevator / Lift",
            note: "Ground Floor lift lobby coordinates are not separately mapped yet; the Ground Floor leg directs to the West Staircase zone pending campus verification.",
            totalLengthPx: (leg1?.lengthPx || 0) + (leg2?.lengthPx || 0)
        };
    }

    const candidates = [];
    if (findLocation(westGround) && findLocation(westFirst)) {
        candidates.push({
            startFloorNode: start.floor === "ground" ? westGround : westFirst,
            destFloorNode: dest.floor === "ground" ? westGround : westFirst,
            label: "West Staircase",
            note: null
        });
    }
    if (findLocation(eastGround) && findLocation(eastFirst)) {
        candidates.push({
            startFloorNode: start.floor === "ground" ? eastGround : eastFirst,
            destFloorNode: dest.floor === "ground" ? eastGround : eastFirst,
            label: "East Staircase",
            note: null
        });
    }

    if (candidates.length === 0) return null;

    candidates.forEach(c => {
        const leg1 = start.name === c.startFloorNode ? { lengthPx: 0 } : measureFloorLeg(start.name, c.startFloorNode, start.floor);
        const leg2 = c.destFloorNode === dest.name ? { lengthPx: 0 } : measureFloorLeg(c.destFloorNode, dest.name, dest.floor);
        c.totalLengthPx = (leg1?.lengthPx || 99999) + (leg2?.lengthPx || 99999);
    });

    candidates.sort((a, b) => a.totalLengthPx - b.totalLengthPx);
    return candidates[0];
}

function formatRouteEstimate(totalLengthPx, isCrossFloor) {
    // Schematic scale (~0.08 m per base pixel + vertical floor transition)
    const meters = Math.max(8, Math.round(totalLengthPx * 0.08 + (isCrossFloor ? 14 : 0)));
    const seconds = Math.max(10, Math.round(meters / 1.15 + (isCrossFloor ? 12 : 0)));
    const mins = Math.floor(seconds / 60);
    const remSec = seconds % 60;
    return {
        distanceLabel: `~${meters} m (est.)`,
        timeLabel: mins > 0 ? `~${mins} min ${remSec}s` : `~${seconds}s`
    };
}

function calculateRoute() {
    if (!startSelect || !destinationSelect) return;

    const startName = startSelect.value;
    const destName = destinationSelect.value;

    if (!startName || !destName) {
        showRouteError("Please choose both a starting location and a destination.");
        return;
    }

    if (startName === destName) {
        showRouteError("Starting point and destination cannot be the same location.");
        return;
    }

    const start = findLocation(startName);
    const destination = findLocation(destName);

    if (!start || !destination) {
        showRouteError("One or both selected locations could not be found in the campus dataset.");
        return;
    }

    const isCrossFloor = start.floor !== destination.floor;
    const isAccessible = Boolean(accessibleToggle?.checked);
    let transferStairs = null;
    let totalLengthPx = 0;

    if (isCrossFloor) {
        transferStairs = chooseBestFloorTransition(start, destination, isAccessible);
        if (!transferStairs) {
            showRouteError("No staircase or elevator connection is available between floors.");
            return;
        }
        totalLengthPx = transferStairs.totalLengthPx;
    } else {
        const leg = measureFloorLeg(start.name, destination.name, start.floor);
        totalLengthPx = leg ? leg.lengthPx : 0;
    }

    const estimate = formatRouteEstimate(totalLengthPx, isCrossFloor);
    state.activeRoute = {
        start,
        destination,
        isCrossFloor,
        transferStairs,
        estimate
    };

    if (crossFloorBanner) {
        if (isCrossFloor) {
            crossFloorBanner.style.display = "flex";
            if (crossFloorText) {
                crossFloorText.textContent = `Cross-Floor Route: ${start.floor === "ground" ? "L00 \u2192 L01" : "L01 \u2192 L00"} via ${transferStairs.label}`;
            }
        } else {
            crossFloorBanner.style.display = "none";
        }
    }

    switchFloor(start.floor, true);
    renderRouteCard(start, destination, isCrossFloor, transferStairs, estimate);
    document.getElementById("map")?.scrollIntoView({ behavior: "smooth", block: "start" });
    showToast(`Route ready: ${start.name} \u2192 ${destination.name}`);
}

function renderRouteCard(start, dest, isCrossFloor, transferStairs, estimate) {
    if (!routeResult) return;

    const startFloorName = getFloorLabel(start.floor);
    const destFloorName = getFloorLabel(dest.floor);

    const noteHtml = transferStairs?.note
        ? `<div class="route-note-banner"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i><span>${escapeHtml(transferStairs.note)}</span></div>`
        : "";

    let stepsHtml = "";
    if (!isCrossFloor) {
        stepsHtml = `
            <div class="route-step-row">
                <div class="step-indicator step-start" aria-hidden="true"><i class="fa-solid fa-person-walking"></i></div>
                <div class="step-content">
                    <strong>Start at ${escapeHtml(start.name)}</strong>
                    <small>${escapeHtml(startFloorName)} &bull; ${escapeHtml(start.wing)}</small>
                </div>
            </div>
            <div class="route-step-row">
                <div class="step-indicator step-waypoint" aria-hidden="true"><i class="fa-solid fa-diamond-turn-right"></i></div>
                <div class="step-content">
                    <strong>Follow the marked corridor path</strong>
                    <small>Walk via the shortest hallway route toward ${escapeHtml(dest.wing)}</small>
                </div>
            </div>
            <div class="route-step-row">
                <div class="step-indicator step-destination" aria-hidden="true"><i class="fa-solid fa-bullseye"></i></div>
                <div class="step-content">
                    <strong>Arrive at ${escapeHtml(dest.name)}</strong>
                    <small>${escapeHtml(destFloorName)}</small>
                </div>
            </div>
        `;
    } else {
        stepsHtml = `
            <div class="route-step-row">
                <div class="step-indicator step-start" aria-hidden="true"><i class="fa-solid fa-person-walking"></i></div>
                <div class="step-content">
                    <strong>Start at ${escapeHtml(start.name)}</strong>
                    <small>${escapeHtml(startFloorName)} &bull; ${escapeHtml(start.wing)}</small>
                </div>
            </div>
            <div class="route-step-row">
                <div class="step-indicator step-waypoint" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></div>
                <div class="step-content">
                    <strong>Walk to ${escapeHtml(transferStairs.startFloorNode)}</strong>
                    <small>Follow the corridor on ${escapeHtml(startFloorName)}</small>
                </div>
            </div>
            <div class="route-step-row">
                <div class="step-indicator step-stairs" aria-hidden="true"><i class="fa-solid ${transferStairs.label.includes("Lift") ? "fa-elevator" : "fa-stairs"}"></i></div>
                <div class="step-content">
                    <strong>Take ${escapeHtml(transferStairs.label)} to ${escapeHtml(destFloorName)}</strong>
                    <small>Switch the floor tab above to view the second leg on the map</small>
                </div>
            </div>
            <div class="route-step-row">
                <div class="step-indicator step-waypoint" aria-hidden="true"><i class="fa-solid fa-diamond-turn-right"></i></div>
                <div class="step-content">
                    <strong>From ${escapeHtml(transferStairs.destFloorNode)}, follow corridor</strong>
                    <small>Proceed toward ${escapeHtml(dest.wing)}</small>
                </div>
            </div>
            <div class="route-step-row">
                <div class="step-indicator step-destination" aria-hidden="true"><i class="fa-solid fa-bullseye"></i></div>
                <div class="step-content">
                    <strong>Arrive at ${escapeHtml(dest.name)}</strong>
                    <small>${escapeHtml(destFloorName)}</small>
                </div>
            </div>
        `;
    }

    routeResult.innerHTML = `
        <div class="route-card">
            <div class="route-header">
                <div class="route-header-main">
                    <div class="route-header-icon" aria-hidden="true">
                        <i class="fa-solid fa-route"></i>
                    </div>
                    <div>
                        <h3>${escapeHtml(start.name)} &rarr; ${escapeHtml(dest.name)}</h3>
                        <p>${isCrossFloor ? `Cross-floor route via ${escapeHtml(transferStairs.label)}` : `Same-floor route on ${escapeHtml(startFloorName)}`}</p>
                    </div>
                </div>

                <div class="route-meta-badges">
                    <div class="meta-badge">
                        <i class="fa-solid fa-clock" aria-hidden="true"></i>
                        <span>${escapeHtml(estimate.timeLabel)}</span>
                    </div>
                    <div class="meta-badge">
                        <i class="fa-solid fa-ruler-horizontal" aria-hidden="true"></i>
                        <span>${escapeHtml(estimate.distanceLabel)}</span>
                    </div>
                    <button type="button" class="voice-btn" id="voiceBtn" title="Read directions aloud">
                        <i class="fa-solid fa-volume-high" aria-hidden="true"></i>
                        <span>Voice</span>
                    </button>
                    <button type="button" class="meta-badge" id="shareRouteBtn" title="Copy route link">
                        <i class="fa-solid fa-share-nodes" aria-hidden="true"></i>
                        <span>Share</span>
                    </button>
                </div>
            </div>
            ${noteHtml}
            <div class="route-steps-container">
                ${stepsHtml}
            </div>
        </div>
    `;

    document.getElementById("voiceBtn")?.addEventListener("click", () => {
        speakDirections(start, dest, isCrossFloor, transferStairs);
    });

    document.getElementById("shareRouteBtn")?.addEventListener("click", () => {
        const url = `${window.location.origin}${window.location.pathname}?start=${encodeURIComponent(start.name)}&dest=${encodeURIComponent(dest.name)}`;
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(url)
                .then(() => showToast("Route link copied to clipboard", "fa-link"))
                .catch(() => showToast("Could not copy automatically. Copy the URL bar after selecting.", "fa-circle-exclamation"));
        } else {
            showToast("Clipboard unavailable in this browser context.", "fa-circle-exclamation");
        }
    });
}

function showRouteError(message) {
    if (!routeResult) return;
    routeResult.innerHTML = `
        <div class="route-empty">
            <div class="route-empty-icon" style="background: var(--red-light); color: var(--red);" aria-hidden="true">
                <i class="fa-solid fa-circle-exclamation"></i>
            </div>
            <h3>Unable to Create Route</h3>
            <p>${escapeHtml(message)}</p>
        </div>
    `;
}

function speakDirections(start, dest, isCrossFloor, transferStairs) {
    if (!("speechSynthesis" in window)) {
        showToast("Voice guidance is not supported in this browser.", "fa-volume-xmark");
        return;
    }

    const voiceBtn = document.getElementById("voiceBtn");
    if (state.isSpeaking) {
        window.speechSynthesis.cancel();
        state.isSpeaking = false;
        if (voiceBtn) {
            voiceBtn.classList.remove("speaking");
            voiceBtn.innerHTML = '<i class="fa-solid fa-volume-high" aria-hidden="true"></i> <span>Voice</span>';
        }
        return;
    }

    const speechText = isCrossFloor
        ? `Starting from ${start.name} on the ${getFloorLabel(start.floor)}. Follow the corridor to ${transferStairs.startFloorNode}. Take the ${transferStairs.label} to the ${getFloorLabel(dest.floor)}. From ${transferStairs.destFloorNode}, follow the corridor toward ${dest.wing} to reach ${dest.name}.`
        : `Starting from ${start.name} on the ${getFloorLabel(start.floor)}. Follow the corridor toward ${dest.wing} until you arrive at ${dest.name}.`;

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.rate = 0.95;
    utterance.onstart = () => {
        state.isSpeaking = true;
        if (voiceBtn) {
            voiceBtn.classList.add("speaking");
            voiceBtn.innerHTML = '<i class="fa-solid fa-stop" aria-hidden="true"></i> <span>Stop</span>';
        }
    };
    utterance.onend = utterance.onerror = () => {
        state.isSpeaking = false;
        if (voiceBtn) {
            voiceBtn.classList.remove("speaking");
            voiceBtn.innerHTML = '<i class="fa-solid fa-volume-high" aria-hidden="true"></i> <span>Voice</span>';
        }
    };
    window.speechSynthesis.speak(utterance);
}

// --- ZOOM & DRAG-TO-PAN ---
function applyZoom() {
    const pct = Math.round(state.zoomLevel * 100);
    if (zoomReadout) zoomReadout.textContent = `${pct}%`;

    document.querySelectorAll(".interactive-floor").forEach(el => {
        el.style.transform = `scale(${state.zoomLevel})`;
        el.style.transformOrigin = "top left";
    });

    if (mapZoomStage) {
        mapZoomStage.style.width = `${Math.max(100, state.zoomLevel * 100)}%`;
        const activeFloorEl = document.querySelector(".floor-map.active-floor .interactive-floor");
        if (activeFloorEl) {
            const baseH = activeFloorEl.offsetHeight || 680;
            activeFloorEl.style.marginBottom = state.zoomLevel > 1 ? `${Math.round(baseH * (state.zoomLevel - 1))}px` : "0px";
        }
    }
}

zoomInBtn?.addEventListener("click", () => {
    state.zoomLevel = Math.min(1.5, Math.round((state.zoomLevel + 0.1) * 10) / 10);
    applyZoom();
    renderRouteForCurrentFloor();
});

zoomOutBtn?.addEventListener("click", () => {
    state.zoomLevel = Math.max(0.8, Math.round((state.zoomLevel - 0.1) * 10) / 10);
    applyZoom();
    renderRouteForCurrentFloor();
});

zoomResetBtn?.addEventListener("click", () => {
    state.zoomLevel = 1;
    applyZoom();
    if (mapViewport) {
        mapViewport.scrollLeft = 0;
        mapViewport.scrollTop = 0;
    }
    renderRouteForCurrentFloor();
    showToast("Map view reset", "fa-expand");
});

// Pointer drag-to-pan on desktop/touch
let isPointerDown = false;
let didDragMap = false;
let panStartX = 0;
let panStartY = 0;
let panScrollLeft = 0;
let panScrollTop = 0;

if (mapViewport) {
    mapViewport.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        isPointerDown = true;
        didDragMap = false;
        panStartX = e.clientX;
        panStartY = e.clientY;
        panScrollLeft = mapViewport.scrollLeft;
        panScrollTop = mapViewport.scrollTop;
        mapViewport.classList.add("is-panning");
    });

    window.addEventListener("pointermove", (e) => {
        if (!isPointerDown || !mapViewport) return;
        const dx = e.clientX - panStartX;
        const dy = e.clientY - panStartY;
        if (Math.hypot(dx, dy) > 5) {
            didDragMap = true;
            mapViewport.scrollLeft = panScrollLeft - dx;
            mapViewport.scrollTop = panScrollTop - dy;
        }
    });

    window.addEventListener("pointerup", () => {
        if (!isPointerDown) return;
        isPointerDown = false;
        mapViewport.classList.remove("is-panning");
        if (didDragMap) {
            setTimeout(() => { didDragMap = false; }, 60);
        }
    });
}

// --- PLANNER EVENTS & RESET ---
routeBtn?.addEventListener("click", calculateRoute);

swapBtn?.addEventListener("click", () => {
    if (!startSelect || !destinationSelect) return;
    const temp = startSelect.value;
    startSelect.value = destinationSelect.value;
    destinationSelect.value = temp;
    if (startSelect.value && destinationSelect.value) {
        calculateRoute();
    }
});

resetBtn?.addEventListener("click", () => {
    if (state.isSpeaking && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        state.isSpeaking = false;
    }
    state.activeRoute = null;
    state.zoomLevel = 1;
    applyZoom();
    clearSvgRoutes();
    clearLocationHighlights();

    if (startSelect) startSelect.value = "";
    if (destinationSelect) destinationSelect.value = "";
    if (searchInput) searchInput.value = "";
    if (clearBtn) clearBtn.hidden = true;
    closeSuggestions();
    if (crossFloorBanner) crossFloorBanner.style.display = "none";
    if (mapViewport) {
        mapViewport.scrollLeft = 0;
        mapViewport.scrollTop = 0;
    }

    switchFloor("ground", true);

    if (routeResult) {
        routeResult.innerHTML = `
            <div class="route-empty">
                <div class="route-empty-icon" aria-hidden="true">
                    <i class="fa-solid fa-route"></i>
                </div>
                <h3>Ready to Navigate</h3>
                <p>Select a starting location and destination above, or click any room on the map to generate corridor walking directions.</p>
            </div>
        `;
    }
    showToast("Map reset to initial state", "fa-rotate-left");
});

accessibleToggle?.addEventListener("change", () => {
    state.accessibleMode = accessibleToggle.checked;
    showToast(
        state.accessibleMode ? "Elevator preference enabled" : "Standard staircase routing enabled",
        "fa-wheelchair"
    );
    if (state.activeRoute) calculateRoute();
});

// --- MOBILE MENU & GLOBAL SHORTCUTS ---
function setMobileMenuOpen(isOpen) {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.toggle("active", isOpen);
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    menuBtn.setAttribute("aria-expanded", String(isOpen));
}

menuBtn?.addEventListener("click", () => {
    setMobileMenuOpen(!mobileMenu?.classList.contains("active"));
});

mobileMenu?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMobileMenuOpen(false));
});

document.addEventListener("click", (e) => {
    if (suggestions && searchInput && !searchInput.contains(e.target) && !suggestions.contains(e.target)) {
        closeSuggestions();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (confirmModalBackdrop?.classList.contains("show")) {
        closeConfirmDialog(false);
    } else if (locationEditModalBackdrop?.classList.contains("show")) {
        closeLocationEditModal();
    } else if (roomModalBackdrop?.classList.contains("show")) {
        closeLocationModal();
    } else if (adminLoginModal?.classList.contains("show")) {
        closeAdminLogin();
    } else if (mobileMenu?.classList.contains("active")) {
        setMobileMenuOpen(false);
    }
});

// Scroll spy for primary navbar
const navSectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');
if ("IntersectionObserver" in window && navSectionLinks.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navSectionLinks.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === id);
            });
        });
    }, { rootMargin: "-35% 0px -55% 0px" });

    ["home", "map", "locations", "about"].forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
    });
}

let resizeTimeout;
window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        applyZoom();
        renderRouteForCurrentFloor();
    }, 150);
});

// ==========================================
// ADMIN PORTAL (STRICT SERVER-SESSION GATE)
// ==========================================

function updateAdminNavState() {
    if (!adminNavBtn) return;
    if (state.isAdminAuthenticated) {
        adminNavBtn.classList.add("logged-in");
        if (adminNavText) adminNavText.textContent = "Admin Active";
        if (adminUserLabel) adminUserLabel.textContent = state.adminUser?.username || "Administrator";
    } else {
        adminNavBtn.classList.remove("logged-in");
        if (adminNavText) adminNavText.textContent = "Admin";
    }
}

function showLoginError(message) {
    if (!adminLoginStatus) return;
    adminLoginStatus.textContent = message;
    adminLoginStatus.hidden = !message;
}

function updateAuthNoticeUI() {
    const titleEl = document.getElementById("authNoticeTitle");
    const textEl = document.getElementById("authNoticeText");
    if (!titleEl || !textEl) return;

    if (AuthService.backendConnected && AuthService.hasAdminUser) {
        titleEl.textContent = "Server authentication active";
        textEl.textContent = "Sign in with your configured administrator account. Sessions use HttpOnly cookies and CSRF protection.";
    } else if (AuthService.backendConnected && !AuthService.hasAdminUser) {
        titleEl.textContent = "No admin account created yet";
        textEl.innerHTML = "Run <code>node server/setup-admin.js</code> in your project folder to create your administrator username and password.";
    } else {
        titleEl.textContent = "Backend authentication not connected";
        textEl.innerHTML = "Start the server with <code>node server/server.js</code> and open <code>http://127.0.0.1:3000</code> to sign in securely.";
    }
}

async function openAdminLogin() {
    if (!adminLoginModal) return;
    lastFocusedElement = document.activeElement;
    showLoginError("");
    if (adminUsername) adminUsername.value = "";
    if (adminPassword) adminPassword.value = "";
    updateAuthNoticeUI();
    adminLoginModal.style.display = "flex";
    adminLoginModal.classList.add("show");
    adminLoginModal.setAttribute("aria-hidden", "false");
    setTimeout(() => adminUsername?.focus(), 30);
    // Refresh backend/session status silently
    await AuthService.checkSession();
    updateAuthNoticeUI();
}

function closeAdminLogin() {
    if (!adminLoginModal) return;
    adminLoginModal.classList.remove("show");
    adminLoginModal.style.display = "none";
    adminLoginModal.setAttribute("aria-hidden", "true");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
}

function requireAdminAccess() {
    if (!state.isAdminAuthenticated) {
        openAdminLogin();
        return false;
    }
    return true;
}

function openAdminPortal() {
    if (!requireAdminAccess()) return;
    if (publicViewContainer && adminPortalWrapper) {
        publicViewContainer.style.display = "none";
        adminPortalWrapper.style.display = "flex";
        adminPortalWrapper.setAttribute("aria-hidden", "false");
        window.scrollTo(0, 0);
        switchAdminTab("overview");
    }
}

function closeAdminPortal() {
    if (publicViewContainer && adminPortalWrapper) {
        adminPortalWrapper.style.display = "none";
        adminPortalWrapper.setAttribute("aria-hidden", "true");
        publicViewContainer.style.display = "block";
        window.scrollTo(0, 0);
    }
}

function handleAdminTrigger(e) {
    if (e) e.preventDefault();
    setMobileMenuOpen(false);
    if (state.isAdminAuthenticated) {
        openAdminPortal();
    } else {
        openAdminLogin();
    }
}

adminNavBtn?.addEventListener("click", handleAdminTrigger);
mobileAdminBtn?.addEventListener("click", handleAdminTrigger);
footerAdminLink?.addEventListener("click", handleAdminTrigger);
closeLoginModalBtn?.addEventListener("click", closeAdminLogin);
adminLoginModal?.addEventListener("click", (e) => {
    if (e.target === adminLoginModal) closeAdminLogin();
});
adminExitBtn?.addEventListener("click", closeAdminPortal);

adminLogoutBtn?.addEventListener("click", async () => {
    await AuthService.logout();
    state.isAdminAuthenticated = false;
    state.adminUser = null;
    updateAdminNavState();
    closeAdminPortal();
    showToast("Signed out of Admin Portal", "fa-right-from-bracket");
});

// Single submit handler (fixes previous duplicate submit/click bug!)
adminLoginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    showLoginError("");

    const u = adminUsername?.value.trim() || "";
    const p = adminPassword?.value || "";
    if (!u || !p) {
        showLoginError("Please enter both your username and password.");
        return;
    }

    if (btnLoginSubmit) {
        btnLoginSubmit.disabled = true;
        btnLoginSubmit.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> <span>Verifying...</span>';
    }

    const res = await AuthService.login(u, p);

    if (btnLoginSubmit) {
        btnLoginSubmit.disabled = false;
        btnLoginSubmit.innerHTML = '<i class="fa-solid fa-right-to-bracket" aria-hidden="true"></i> <span>Sign In</span>';
    }

    if (res.ok) {
        state.isAdminAuthenticated = true;
        state.adminUser = res.user;
        updateAdminNavState();
        closeAdminLogin();
        openAdminPortal();
        showToast("Signed in successfully", "fa-shield-halved");
    } else {
        showLoginError(res.error);
    }
});

// --- ADMIN TABS ---
function switchAdminTab(tabName) {
    if (!requireAdminAccess()) return;
    state.adminActiveTab = tabName;

    adminNavItems.forEach(item => {
        item.classList.toggle("active", item.dataset.tab === tabName);
    });

    const targetPaneId = `tab${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`;
    adminTabPanes.forEach(pane => {
        pane.classList.toggle("active", pane.id === targetPaneId);
    });

    if (tabName === "overview") updateDashboardKpis();
    if (tabName === "locations") renderAdminLocationsTable();
    if (tabName === "sequence") renderAdminSequenceList();
    if (tabName === "notices") renderAdminNoticesList();
    if (tabName === "status") renderAdminStatusGrid();
}

adminNavItems.forEach(item => {
    item.addEventListener("click", () => switchAdminTab(item.dataset.tab));
});

// --- ADMIN TAB 1: OVERVIEW & REAL LOCAL ANALYTICS ---
function updateDashboardKpis() {
    const total = locations.length;
    const available = locations.filter(l => !l.status || l.status === "available").length;
    const occupied = locations.filter(l => l.status === "occupied").length;
    const maintenance = locations.filter(l => l.status === "maintenance").length;
    const groundCount = locations.filter(l => l.floor === "ground").length;
    const firstCount = locations.filter(l => l.floor === "first").length;

    const setEl = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };

    setEl("kpiTotalRooms", String(total));
    setEl("kpiAvailableRooms", String(available));
    setEl("kpiOccupiedRooms", String(occupied));
    setEl("kpiMaintenanceRooms", String(maintenance));
    setEl("kpiGroundCount", `${groundCount} Rooms`);
    setEl("kpiFirstCount", `${firstCount} Rooms`);

    const barGround = document.getElementById("barGroundFill");
    const barFirst = document.getElementById("barFirstFill");
    if (barGround) barGround.style.width = total > 0 ? `${Math.round((groundCount / total) * 100)}%` : "0%";
    if (barFirst) barFirst.style.width = total > 0 ? `${Math.round((firstCount / total) * 100)}%` : "0%";

    renderPopularRoomsAnalytics();
}

function renderPopularRoomsAnalytics() {
    if (!adminPopularRoomsList) return;
    adminPopularRoomsList.innerHTML = "";

    const entries = Object.entries(roomViewCounts)
        .filter(([name, count]) => count > 0 && findLocation(name))
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4);

    if (entries.length === 0) {
        adminPopularRoomsList.innerHTML = `
            <li>
                <div class="room-pop-info">
                    <strong>No room views recorded yet</strong>
                    <small>Open room details from the map or directory to track local popularity.</small>
                </div>
            </li>
        `;
        return;
    }

    entries.forEach(([name, count], idx) => {
        const loc = findLocation(name);
        const li = document.createElement("li");
        li.innerHTML = `
            <span class="rank-badge">${idx + 1}</span>
            <div class="room-pop-info">
                <strong>${escapeHtml(loc.name)}</strong>
                <small>${escapeHtml(getFloorLabel(loc.floor))} &bull; ${escapeHtml(loc.wing)}</small>
            </div>
            <span class="search-count">${count} view${count === 1 ? "" : "s"}</span>
        `;
        adminPopularRoomsList.appendChild(li);
    });
}

btnQuickAddRoom?.addEventListener("click", () => {
    if (requireAdminAccess()) openLocationEditModal();
});

// --- ADMIN TAB 2: ROOMS CRUD TABLE ---
function renderAdminLocationsTable() {
    if (!adminTableBody) return;
    adminTableBody.innerHTML = "";

    const searchVal = adminRoomSearch?.value.toLowerCase().trim() || "";
    const floorVal = adminFloorFilter?.value || "all";
    const catVal = adminCategoryFilter?.value || "all";

    const filtered = locations.filter(loc => {
        const matchesSearch = !searchVal ||
            loc.name.toLowerCase().includes(searchVal) ||
            (loc.desc || "").toLowerCase().includes(searchVal) ||
            (loc.wing || "").toLowerCase().includes(searchVal);
        const matchesFloor = floorVal === "all" || loc.floor === floorVal;
        const matchesCat = catVal === "all" || loc.category === catVal;
        return matchesSearch && matchesFloor && matchesCat;
    });

    if (filtered.length === 0) {
        adminTableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 32px 16px; color: var(--muted);">
                    No campus rooms match the active search and filter criteria.
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(loc => {
        const tr = document.createElement("tr");
        const globalIndex = locations.findIndex(l => l.name === loc.name);
        const floorBadge = loc.floor === "ground"
            ? '<span class="card-tag tag-ground">L00</span>'
            : '<span class="card-tag tag-first">L01</span>';
        const statusClass = loc.status === "occupied" ? "occupied" : (loc.status === "maintenance" ? "maintenance" : "");

        tr.innerHTML = `
            <td><span class="seq-badge">#${globalIndex + 1}</span></td>
            <td>
                <div class="table-room-cell">
                    <div class="table-room-icon" aria-hidden="true">
                        <i class="fa-solid ${sanitizeIconClass(loc.icon)}"></i>
                    </div>
                    <div>
                        <strong>${escapeHtml(loc.name)}</strong>
                        <small>${escapeHtml(loc.desc || "")}</small>
                    </div>
                </div>
            </td>
            <td>${floorBadge}</td>
            <td><span class="card-tag tag-cat">${escapeHtml((loc.category || "classroom").toUpperCase())}</span></td>
            <td>
                <strong style="font-size: 12.5px; color: var(--dark);">${escapeHtml(loc.wing || "Wing")}</strong>
                <div style="font-size: 11px; color: var(--muted);">${escapeHtml((loc.doorSide || "north").toUpperCase())} Corridor</div>
            </td>
            <td><span class="status-badge-inline ${statusClass}">${escapeHtml(getStatusLabel(loc.status))}</span></td>
            <td>
                <div class="table-actions">
                    <button type="button" class="btn-table-action btn-table-up" title="Move up" aria-label="Move ${escapeHtml(loc.name)} up" ${globalIndex === 0 ? "disabled" : ""}>
                        <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                    </button>
                    <button type="button" class="btn-table-action btn-table-down" title="Move down" aria-label="Move ${escapeHtml(loc.name)} down" ${globalIndex === locations.length - 1 ? "disabled" : ""}>
                        <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                    </button>
                    <button type="button" class="btn-table-action btn-table-edit" title="Edit room" aria-label="Edit ${escapeHtml(loc.name)}">
                        <i class="fa-solid fa-pen" aria-hidden="true"></i>
                    </button>
                    <button type="button" class="btn-table-action btn-table-delete" title="Delete room" aria-label="Delete ${escapeHtml(loc.name)}">
                        <i class="fa-solid fa-trash" aria-hidden="true"></i>
                    </button>
                </div>
            </td>
        `;

        tr.querySelector(".btn-table-edit")?.addEventListener("click", () => openLocationEditModal(loc));
        tr.querySelector(".btn-table-up")?.addEventListener("click", () => moveLocationInSequence(loc.name, -1));
        tr.querySelector(".btn-table-down")?.addEventListener("click", () => moveLocationInSequence(loc.name, 1));
        tr.querySelector(".btn-table-delete")?.addEventListener("click", async () => {
            if (!requireAdminAccess()) return;
            const ok = await openConfirmDialog({
                title: "Delete Room",
                message: `Remove "${loc.name}" from the campus map and directory?`,
                confirmLabel: "Delete Room"
            });
            if (!ok) return;
            if (AuthService.backendConnected) {
                const res = await AuthService.request(`/api/locations/${encodeURIComponent(loc.name)}`, { method: "DELETE" });
                if (!res.ok) {
                    showToast(res.data.error || "Failed to delete room.", "fa-triangle-exclamation");
                    if (res.status === 401) { closeAdminPortal(); openAdminLogin(); }
                    return;
                }
                if (Array.isArray(res.data.locations)) locations = res.data.locations;
            } else {
                locations = locations.filter(l => l.name !== loc.name);
            }
            if (state.activeRoute && (state.activeRoute.start.name === loc.name || state.activeRoute.destination.name === loc.name)) {
                resetBtn?.click();
            }
            persistLocationsDatabase();
            renderAdminLocationsTable();
            renderAdminSequenceList();
            renderAdminStatusGrid();
            showToast(`Removed "${loc.name}"`, "fa-trash");
        });

        adminTableBody.appendChild(tr);
    });
}

adminRoomSearch?.addEventListener("input", renderAdminLocationsTable);
adminFloorFilter?.addEventListener("change", renderAdminLocationsTable);
adminCategoryFilter?.addEventListener("change", renderAdminLocationsTable);
btnAddNewLocation?.addEventListener("click", () => {
    if (requireAdminAccess()) openLocationEditModal();
});
btnGoToSequence?.addEventListener("click", () => switchAdminTab("sequence"));

// --- ADD / EDIT LOCATION MODAL ---
function showEditFormError(msg) {
    if (!editFormError) return;
    editFormError.textContent = msg;
    editFormError.hidden = !msg;
}

function openLocationEditModal(existingLocation = null, defaultCategory = "classroom") {
    if (!requireAdminAccess() || !locationEditModalBackdrop) return;
    lastFocusedElement = document.activeElement;
    showEditFormError("");

    const ensureOption = (selectEl, value, label) => {
        if (!selectEl || !value) return;
        if (!Array.from(selectEl.options).some(opt => opt.value === value)) {
            const opt = document.createElement("option");
            opt.value = value;
            opt.textContent = label || value;
            selectEl.appendChild(opt);
        }
    };

    if (existingLocation) {
        editOriginalName.value = existingLocation.name;
        editModalHeading.textContent = `Edit: ${existingLocation.name}`;
        editModalActionTitle.textContent = "Edit Room";
        editLocationName.value = existingLocation.name;
        editLocationFloor.value = existingLocation.floor;
        ensureOption(editLocationCategory, existingLocation.category, existingLocation.category.toUpperCase());
        editLocationCategory.value = existingLocation.category;
        editLocationWing.value = existingLocation.wing || "North Wing";
        editLocationDoorSide.value = existingLocation.doorSide || "north";
        const iconVal = sanitizeIconClass(existingLocation.icon);
        ensureOption(editLocationIcon, iconVal, iconVal);
        editLocationIcon.value = iconVal;
        editLocationDesc.value = existingLocation.desc || "";
        editLocationStatus.value = existingLocation.status || "available";
        if (editModalIconPreview) {
            editModalIconPreview.innerHTML = `<i class="fa-solid ${iconVal}" aria-hidden="true"></i>`;
        }
    } else {
        const iconVal = defaultCategory === "classroom" ? "fa-chalkboard" : "fa-flask";
        editOriginalName.value = "";
        editModalHeading.textContent = defaultCategory === "classroom" ? "Add New Classroom" : "Add New Room";
        editModalActionTitle.textContent = "New Room";
        editLocationName.value = "";
        editLocationFloor.value = "ground";
        editLocationCategory.value = defaultCategory;
        editLocationWing.value = "North Wing";
        editLocationDoorSide.value = "north";
        editLocationIcon.value = iconVal;
        editLocationDesc.value = "";
        editLocationStatus.value = "available";
        if (editModalIconPreview) {
            editModalIconPreview.innerHTML = `<i class="fa-solid ${iconVal}" aria-hidden="true"></i>`;
        }
    }

    locationEditModalBackdrop.style.display = "flex";
    locationEditModalBackdrop.classList.add("show");
    locationEditModalBackdrop.setAttribute("aria-hidden", "false");
    setTimeout(() => editLocationName?.focus(), 30);
}

function closeLocationEditModal() {
    if (!locationEditModalBackdrop) return;
    locationEditModalBackdrop.classList.remove("show");
    locationEditModalBackdrop.style.display = "none";
    locationEditModalBackdrop.setAttribute("aria-hidden", "true");
    showEditFormError("");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
}

closeLocationEditBtn?.addEventListener("click", closeLocationEditModal);
btnCancelEditLocation?.addEventListener("click", closeLocationEditModal);
locationEditModalBackdrop?.addEventListener("click", (e) => {
    if (e.target === locationEditModalBackdrop) closeLocationEditModal();
});

editLocationIcon?.addEventListener("change", () => {
    if (editModalIconPreview) {
        editModalIconPreview.innerHTML = `<i class="fa-solid ${sanitizeIconClass(editLocationIcon.value)}" aria-hidden="true"></i>`;
    }
});

// Single submit handler (fixes previous duplicate submit/click bug!)
locationEditForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!requireAdminAccess()) return;
    showEditFormError("");

    const name = editLocationName?.value.trim() || "";
    if (!name || name.length < 2) {
        showEditFormError("Room name must be at least 2 characters.");
        editLocationName?.focus();
        return;
    }

    const origName = editOriginalName?.value.trim() || "";
    const isEditing = Boolean(origName);
    const isDuplicate = locations.some(l =>
        l.name.toLowerCase() === name.toLowerCase() &&
        (!isEditing || l.name.toLowerCase() !== origName.toLowerCase())
    );
    if (isDuplicate) {
        showEditFormError(`A location named "${name}" already exists.`);
        editLocationName?.focus();
        return;
    }

    const candidate = {
        name,
        floor: editLocationFloor?.value || "ground",
        category: editLocationCategory?.value || "classroom",
        icon: sanitizeIconClass(editLocationIcon?.value),
        desc: editLocationDesc?.value.trim() || `${name} on ${getFloorLabel(editLocationFloor?.value || "ground")}.`,
        wing: editLocationWing?.value || "North Wing",
        doorSide: editLocationDoorSide?.value || "north",
        status: editLocationStatus?.value || "available"
    };
    const validated = validateLocationRecord(candidate);
    if (!validated.valid) {
        showEditFormError(validated.reason);
        return;
    }

    if (btnSaveLocation) btnSaveLocation.disabled = true;
    try {
        if (AuthService.backendConnected) {
            const path = isEditing ? `/api/locations/${encodeURIComponent(origName)}` : "/api/locations";
            const method = isEditing ? "PUT" : "POST";
            const existing = isEditing ? findLocation(origName) : null;
            const payload = existing ? { ...existing, ...validated.location } : validated.location;
            const res = await AuthService.request(path, { method, body: JSON.stringify(payload) });
            if (!res.ok) {
                showEditFormError(res.data.error || "Could not save location to server.");
                if (res.status === 401) { closeLocationEditModal(); closeAdminPortal(); openAdminLogin(); }
                return;
            }
            if (Array.isArray(res.data.locations)) locations = res.data.locations;
        } else {
            if (isEditing) {
                const idx = locations.findIndex(l => l.name === origName);
                if (idx !== -1) locations[idx] = { ...locations[idx], ...validated.location };
            } else {
                locations.push(validated.location);
            }
        }

        if (isEditing && origName !== name) {
            const oldBtn = findFloorLocationBtn(origName);
            if (oldBtn) oldBtn.dataset.location = name;
            const updatedLoc = findLocation(name);
            if (startSelect?.value === origName) startSelect.value = name;
            if (destinationSelect?.value === origName) destinationSelect.value = name;
            if (updatedLoc && state.activeRoute?.start.name === origName) state.activeRoute.start = updatedLoc;
            if (updatedLoc && state.activeRoute?.destination.name === origName) state.activeRoute.destination = updatedLoc;
        }

        showToast(isEditing ? `Updated "${name}"` : `Added "${name}"`);
        persistLocationsDatabase();
        closeLocationEditModal();
        renderAdminLocationsTable();
        renderAdminSequenceList();
        renderAdminStatusGrid();
        renderRouteForCurrentFloor();
    } finally {
        if (btnSaveLocation) btnSaveLocation.disabled = false;
    }
});

// --- ADMIN TAB 3: CLASS SEQUENCE ---
function getScopedSequenceList() {
    const scope = adminSequenceScope?.value || "classrooms";
    const searchVal = adminSequenceSearch?.value.toLowerCase().trim() || "";
    return locations.filter(loc => {
        let matchesScope = true;
        if (scope === "classrooms") matchesScope = loc.category === "classroom";
        else if (scope === "ground") matchesScope = loc.category === "classroom" && loc.floor === "ground";
        else if (scope === "first") matchesScope = loc.category === "classroom" && loc.floor === "first";

        const matchesSearch = !searchVal ||
            loc.name.toLowerCase().includes(searchVal) ||
            (loc.desc || "").toLowerCase().includes(searchVal) ||
            (loc.wing || "").toLowerCase().includes(searchVal);

        return matchesScope && matchesSearch;
    });
}

function renderAdminSequenceList() {
    if (!adminSequenceList) return;
    adminSequenceList.innerHTML = "";
    const scopedList = getScopedSequenceList();

    if (scopedList.length === 0) {
        adminSequenceList.innerHTML = `
            <div style="text-align: center; padding: 32px 16px; background: var(--card-bg); border: 1px dashed var(--border-strong); border-radius: var(--radius-md); color: var(--muted);">
                No rooms match the current sequence filter.
            </div>
        `;
        return;
    }

    scopedList.forEach((loc, index) => {
        const card = document.createElement("div");
        card.className = "sequence-item-card";
        card.draggable = true;
        card.dataset.locationName = loc.name;

        const floorBadge = loc.floor === "ground"
            ? '<span class="card-tag tag-ground">L00</span>'
            : '<span class="card-tag tag-first">L01</span>';
        const statusClass = loc.status === "occupied" ? "occupied" : (loc.status === "maintenance" ? "maintenance" : "");

        card.innerHTML = `
            <div class="seq-left">
                <div class="seq-drag-handle" title="Drag to reorder" aria-hidden="true">
                    <i class="fa-solid fa-grip-vertical"></i>
                </div>
                <div class="seq-badge-wrap">
                    <span>#</span>
                    <input type="number" min="1" max="${scopedList.length}" class="seq-input" value="${index + 1}" aria-label="Sequence position for ${escapeHtml(loc.name)}">
                </div>
                <div class="seq-icon" aria-hidden="true">
                    <i class="fa-solid ${sanitizeIconClass(loc.icon)}"></i>
                </div>
                <div class="seq-info">
                    <strong>${escapeHtml(loc.name)}</strong>
                    <div class="seq-meta">
                        ${floorBadge}
                        <span>${escapeHtml(loc.wing || "Campus Wing")}</span>
                        <span class="status-badge-inline ${statusClass}">${escapeHtml(getStatusLabel(loc.status))}</span>
                    </div>
                </div>
            </div>
            <div class="seq-actions">
                <button type="button" class="seq-btn btn-seq-up" title="Move up" aria-label="Move ${escapeHtml(loc.name)} up" ${index === 0 ? "disabled" : ""}>
                    <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>
                </button>
                <button type="button" class="seq-btn btn-seq-down" title="Move down" aria-label="Move ${escapeHtml(loc.name)} down" ${index === scopedList.length - 1 ? "disabled" : ""}>
                    <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                </button>
                <button type="button" class="seq-btn seq-btn-edit btn-seq-edit" title="Edit room" aria-label="Edit ${escapeHtml(loc.name)}">
                    <i class="fa-solid fa-pen" aria-hidden="true"></i>
                </button>
            </div>
        `;

        card.querySelector(".btn-seq-up")?.addEventListener("click", () => moveScopedSequenceItem(loc.name, -1));
        card.querySelector(".btn-seq-down")?.addEventListener("click", () => moveScopedSequenceItem(loc.name, 1));
        card.querySelector(".btn-seq-edit")?.addEventListener("click", () => openLocationEditModal(loc, "classroom"));

        const inputNum = card.querySelector(".seq-input");
        inputNum?.addEventListener("change", () => {
            const targetPos = parseInt(inputNum.value, 10);
            if (!Number.isNaN(targetPos) && targetPos >= 1 && targetPos <= scopedList.length) {
                jumpScopedSequenceItem(loc.name, targetPos - 1);
            } else {
                inputNum.value = String(index + 1);
                showToast(`Enter a position between 1 and ${scopedList.length}.`, "fa-circle-exclamation");
            }
        });

        card.addEventListener("dragstart", (e) => {
            draggedLocationName = loc.name;
            card.classList.add("dragging");
            e.dataTransfer?.setData("text/plain", loc.name);
        });
        card.addEventListener("dragend", () => {
            draggedLocationName = null;
            card.classList.remove("dragging");
        });
        card.addEventListener("dragover", (e) => {
            e.preventDefault();
            const draggingCard = adminSequenceList.querySelector(".sequence-item-card.dragging");
            if (draggingCard && draggingCard !== card) {
                const rect = card.getBoundingClientRect();
                const insertAfter = (e.clientY - rect.top) > rect.height / 2;
                adminSequenceList.insertBefore(draggingCard, insertAfter ? card.nextSibling : card);
            }
        });
        card.addEventListener("drop", (e) => {
            e.preventDefault();
            if (!draggedLocationName) return;
            const newOrder = Array.from(adminSequenceList.querySelectorAll(".sequence-item-card"))
                .map(c => c.dataset.locationName)
                .filter(Boolean);
            applyNewScopedOrder(newOrder);
        });

        adminSequenceList.appendChild(card);
    });
}

async function syncOrderToServer() {
    if (!AuthService.backendConnected) return true;
    const res = await AuthService.request("/api/locations-order", {
        method: "PUT",
        body: JSON.stringify({ order: locations.map(l => l.name) })
    });
    if (!res.ok) {
        showToast(res.data.error || "Failed to save order to server.", "fa-triangle-exclamation");
        if (res.status === 401) { closeAdminPortal(); openAdminLogin(); }
        return false;
    }
    if (Array.isArray(res.data.locations)) locations = res.data.locations;
    return true;
}

async function moveLocationInSequence(locName, direction) {
    if (!requireAdminAccess()) return;
    const idx = locations.findIndex(l => l.name === locName);
    const targetIdx = idx + direction;
    if (idx === -1 || targetIdx < 0 || targetIdx >= locations.length) return;
    [locations[idx], locations[targetIdx]] = [locations[targetIdx], locations[idx]];
    if (!(await syncOrderToServer())) return;
    persistLocationsDatabase();
    renderAdminLocationsTable();
    renderAdminSequenceList();
    showToast(`Reordered "${locName}"`);
}

async function moveScopedSequenceItem(locName, direction) {
    if (!requireAdminAccess()) return;
    const scoped = getScopedSequenceList();
    const currIdx = scoped.findIndex(l => l.name === locName);
    const targetIdx = currIdx + direction;
    if (currIdx === -1 || targetIdx < 0 || targetIdx >= scoped.length) return;
    const idx1 = locations.findIndex(l => l.name === locName);
    const idx2 = locations.findIndex(l => l.name === scoped[targetIdx].name);
    if (idx1 === -1 || idx2 === -1) return;
    [locations[idx1], locations[idx2]] = [locations[idx2], locations[idx1]];
    if (!(await syncOrderToServer())) return;
    persistLocationsDatabase();
    renderAdminSequenceList();
    renderAdminLocationsTable();
    showToast(`Moved "${locName}" ${direction < 0 ? "up" : "down"}`);
}

async function jumpScopedSequenceItem(locName, targetIndex) {
    if (!requireAdminAccess()) return;
    const scoped = getScopedSequenceList();
    const currIdx = scoped.findIndex(l => l.name === locName);
    if (currIdx === -1 || currIdx === targetIndex) return;
    const [moved] = scoped.splice(currIdx, 1);
    scoped.splice(targetIndex, 0, moved);
    await applyNewScopedOrder(scoped.map(l => l.name));
}

async function applyNewScopedOrder(newNamesOrder) {
    const orderSet = new Set(newNamesOrder);
    const slots = [];
    locations.forEach((loc, i) => {
        if (orderSet.has(loc.name)) slots.push(i);
    });
    const orderedItems = newNamesOrder.map(name => locations.find(l => l.name === name)).filter(Boolean);
    slots.forEach((slotIdx, i) => {
        if (orderedItems[i]) locations[slotIdx] = orderedItems[i];
    });
    if (!(await syncOrderToServer())) return;
    persistLocationsDatabase();
    renderAdminSequenceList();
    renderAdminLocationsTable();
    showToast("Class sequence updated");
}

adminSequenceSearch?.addEventListener("input", renderAdminSequenceList);
adminSequenceScope?.addEventListener("change", renderAdminSequenceList);
btnSequenceAddClass?.addEventListener("click", () => openLocationEditModal(null, "classroom"));
btnSaveClassSequence?.addEventListener("click", async () => {
    if (!requireAdminAccess()) return;
    if (!(await syncOrderToServer())) return;
    persistLocationsDatabase();
    showToast("Class sequence saved");
});
btnResetClassSequence?.addEventListener("click", async () => {
    if (!requireAdminAccess()) return;
    const ok = await openConfirmDialog({
        title: "Reset Class Sequence",
        message: "Restore the default ARMIET ordering of rooms and classes?",
        confirmLabel: "Reset Order",
        isDanger: false
    });
    if (!ok) return;
    const defaultOrder = defaultLocations.map(d => d.name);
    locations.sort((a, b) => {
        const ia = defaultOrder.indexOf(a.name);
        const ib = defaultOrder.indexOf(b.name);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return 0;
    });
    if (!(await syncOrderToServer())) return;
    persistLocationsDatabase();
    renderAdminSequenceList();
    renderAdminLocationsTable();
    showToast("Restored default class order");
});

// --- ADMIN TAB 4: ANNOUNCEMENTS ---
noticeTextInput?.addEventListener("input", () => {
    if (noticeCharHint) {
        noticeCharHint.textContent = `${noticeTextInput.value.length} / 300 characters`;
    }
});

function renderAdminNoticesList() {
    if (!adminNoticesList) return;
    adminNoticesList.innerHTML = "";

    if (campusNotices.length === 0) {
        adminNoticesList.innerHTML = '<p style="color: var(--muted); font-size: 13px;">No announcements published.</p>';
        return;
    }

    campusNotices.forEach(n => {
        const div = document.createElement("div");
        div.className = "notice-item-card";
        div.innerHTML = `
            <div class="notice-item-main">
                <strong>${escapeHtml(n.text)}</strong>
                <small>${escapeHtml(n.createdAt)} &bull; ${n.isActive ? '<span style="color: var(--green); font-weight: 700;">ACTIVE</span>' : "ARCHIVED"}</small>
            </div>
            <div class="notice-item-actions">
                <button type="button" class="btn-table-action" data-action="toggle" title="${n.isActive ? "Archive notice" : "Set as active banner"}">
                    <i class="fa-solid ${n.isActive ? "fa-eye-slash" : "fa-eye"}" aria-hidden="true"></i>
                </button>
                <button type="button" class="btn-table-action btn-table-delete" data-action="delete" title="Delete notice">
                    <i class="fa-solid fa-trash" aria-hidden="true"></i>
                </button>
            </div>
        `;

        div.querySelector('[data-action="toggle"]')?.addEventListener("click", async () => {
            if (!requireAdminAccess()) return;
            const willActivate = !n.isActive;
            if (AuthService.backendConnected) {
                const res = await AuthService.request(`/api/notices/${encodeURIComponent(n.id)}`, {
                    method: "PATCH",
                    body: JSON.stringify({ isActive: willActivate })
                });
                if (!res.ok) {
                    showToast(res.data.error || "Failed to update notice.", "fa-triangle-exclamation");
                    if (res.status === 401) { closeAdminPortal(); openAdminLogin(); }
                    return;
                }
                if (Array.isArray(res.data.notices)) campusNotices = res.data.notices;
            } else {
                if (willActivate) campusNotices.forEach(item => { item.isActive = false; });
                n.isActive = willActivate;
            }
            persistCampusNotices();
            showToast(willActivate ? "Notice activated" : "Notice archived");
        });

        div.querySelector('[data-action="delete"]')?.addEventListener("click", async () => {
            if (!requireAdminAccess()) return;
            const ok = await openConfirmDialog({
                title: "Delete Announcement",
                message: "Remove this announcement permanently?",
                confirmLabel: "Delete"
            });
            if (!ok) return;
            if (AuthService.backendConnected) {
                const res = await AuthService.request(`/api/notices/${encodeURIComponent(n.id)}`, { method: "DELETE" });
                if (!res.ok) {
                    showToast(res.data.error || "Failed to delete notice.", "fa-triangle-exclamation");
                    if (res.status === 401) { closeAdminPortal(); openAdminLogin(); }
                    return;
                }
                if (Array.isArray(res.data.notices)) campusNotices = res.data.notices;
            } else {
                campusNotices = campusNotices.filter(item => item.id !== n.id);
            }
            persistCampusNotices();
            showToast("Announcement deleted", "fa-trash");
        });

        adminNoticesList.appendChild(div);
    });
}

btnPublishNotice?.addEventListener("click", async () => {
    if (!requireAdminAccess()) return;
    const text = noticeTextInput?.value.trim() || "";
    if (!text) {
        showToast("Please enter announcement text.", "fa-circle-exclamation");
        noticeTextInput?.focus();
        return;
    }

    const isActive = Boolean(noticeActiveCheck?.checked);
    if (AuthService.backendConnected) {
        const res = await AuthService.request("/api/notices", {
            method: "POST",
            body: JSON.stringify({ text: text.slice(0, 300), isActive })
        });
        if (!res.ok) {
            showToast(res.data.error || "Failed to publish announcement.", "fa-triangle-exclamation");
            if (res.status === 401) { closeAdminPortal(); openAdminLogin(); }
            return;
        }
        if (Array.isArray(res.data.notices)) campusNotices = res.data.notices;
    } else {
        if (isActive) campusNotices.forEach(n => { n.isActive = false; });
        campusNotices.unshift({
            id: `notice-${Date.now()}`,
            text: text.slice(0, 300),
            isActive,
            createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        });
    }
    persistCampusNotices();
    if (noticeTextInput) noticeTextInput.value = "";
    if (noticeCharHint) noticeCharHint.textContent = "0 / 300 characters";
    showToast("Announcement published");
});

// --- ADMIN TAB 5: ROOM OCCUPANCY ---
function renderAdminStatusGrid() {
    if (!adminStatusGrid) return;
    adminStatusGrid.innerHTML = "";

    const searchVal = adminStatusSearch?.value.toLowerCase().trim() || "";
    const floorVal = adminStatusFloorFilter?.value || "all";
    const statusVal = adminStatusStateFilter?.value || "all";

    const filtered = locations.filter(loc => {
        const currentStatus = loc.status || "available";
        const matchesSearch = !searchVal ||
            loc.name.toLowerCase().includes(searchVal) ||
            (loc.wing || "").toLowerCase().includes(searchVal);
        const matchesFloor = floorVal === "all" || loc.floor === floorVal;
        const matchesStatus = statusVal === "all" || currentStatus === statusVal;
        return matchesSearch && matchesFloor && matchesStatus;
    });

    if (filtered.length === 0) {
        adminStatusGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 24px; color: var(--muted);">No rooms match your filter.</p>';
        return;
    }

    filtered.forEach(loc => {
        const card = document.createElement("div");
        card.className = "status-toggle-card";
        card.innerHTML = `
            <div class="status-card-info">
                <strong>${escapeHtml(loc.name)}</strong>
                <small>${escapeHtml(getFloorLabel(loc.floor))} &bull; ${escapeHtml(loc.wing)}</small>
            </div>
            <select class="status-select-btn" aria-label="Occupancy status for ${escapeHtml(loc.name)}">
                <option value="available" ${(!loc.status || loc.status === "available") ? "selected" : ""}>Available</option>
                <option value="occupied" ${loc.status === "occupied" ? "selected" : ""}>In Class</option>
                <option value="maintenance" ${loc.status === "maintenance" ? "selected" : ""}>Maintenance</option>
            </select>
        `;

        card.querySelector("select")?.addEventListener("change", async (e) => {
            if (!requireAdminAccess()) return;
            const nextStatus = e.target.value;
            if (!VALID_STATUSES.includes(nextStatus)) return;
            const prevStatus = loc.status || "available";
            if (AuthService.backendConnected) {
                const res = await AuthService.request(`/api/locations/${encodeURIComponent(loc.name)}/status`, {
                    method: "PATCH",
                    body: JSON.stringify({ status: nextStatus })
                });
                if (!res.ok) {
                    e.target.value = prevStatus;
                    showToast(res.data.error || "Failed to update status.", "fa-triangle-exclamation");
                    if (res.status === 401) { closeAdminPortal(); openAdminLogin(); }
                    return;
                }
                if (Array.isArray(res.data.locations)) locations = res.data.locations;
            } else {
                loc.status = nextStatus;
            }
            persistLocationsDatabase();
            showToast(`${loc.name} set to ${getStatusLabel(nextStatus)}`);
        });

        adminStatusGrid.appendChild(card);
    });
}

adminStatusSearch?.addEventListener("input", renderAdminStatusGrid);
adminStatusFloorFilter?.addEventListener("change", renderAdminStatusGrid);
adminStatusStateFilter?.addEventListener("change", renderAdminStatusGrid);

// --- ADMIN TAB 6: BACKUP, IMPORT & RESET ---
btnExportJson?.addEventListener("click", () => {
    if (!requireAdminAccess()) return;
    const blob = new Blob([JSON.stringify(locations, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `armiet_campus_locations_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Exported campus configuration JSON", "fa-download");
});

btnImportJson?.addEventListener("click", () => {
    if (requireAdminAccess()) importJsonFileInput?.click();
});

importJsonFileInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
        try {
            const parsed = JSON.parse(String(event.target?.result || ""));
            const result = validateLocationsArray(parsed);
            if (!result.valid) {
                showToast(result.error, "fa-triangle-exclamation");
                return;
            }
            const ok = await openConfirmDialog({
                title: "Import Configuration",
                message: `Replace the current ${locations.length} locations with ${result.locations.length} validated locations from "${file.name}"?`,
                confirmLabel: "Import JSON",
                isDanger: false
            });
            if (!ok) return;
            if (AuthService.backendConnected) {
                const res = await AuthService.request("/api/locations/import", {
                    method: "POST",
                    body: JSON.stringify({ locations: result.locations })
                });
                if (!res.ok) {
                    showToast(res.data.error || "Server rejected imported JSON.", "fa-triangle-exclamation");
                    if (res.status === 401) { closeAdminPortal(); openAdminLogin(); }
                    return;
                }
                locations = Array.isArray(res.data.locations) ? res.data.locations : result.locations;
            } else {
                locations = result.locations;
            }
            persistLocationsDatabase();
            renderAdminLocationsTable();
            renderAdminSequenceList();
            renderAdminStatusGrid();
            showToast(`Imported ${locations.length} validated locations`, "fa-file-import");
        } catch {
            showToast("Invalid JSON file: could not parse syntax.", "fa-triangle-exclamation");
        } finally {
            importJsonFileInput.value = "";
        }
    };
    reader.onerror = () => {
        showToast("Failed to read the selected file.", "fa-triangle-exclamation");
        importJsonFileInput.value = "";
    };
    reader.readAsText(file);
});

btnResetDefaults?.addEventListener("click", async () => {
    if (!requireAdminAccess()) return;
    const ok = await openConfirmDialog({
        title: "Restore 44 Default Locations",
        message: "This will revert all room edits, custom additions, ordering, and occupancy statuses to the default ARMIET configuration.",
        confirmLabel: "Restore Defaults"
    });
    if (!ok) return;
    if (AuthService.backendConnected) {
        const res = await AuthService.request("/api/locations/reset", { method: "POST" });
        if (!res.ok) {
            showToast(res.data.error || "Failed to reset defaults.", "fa-triangle-exclamation");
            if (res.status === 401) { closeAdminPortal(); openAdminLogin(); }
            return;
        }
        locations = Array.isArray(res.data.locations) ? res.data.locations : cloneLocations(defaultLocations);
    } else {
        safeStorageRemove(STORAGE_KEYS.locations);
        locations = cloneLocations(defaultLocations);
    }
    persistLocationsDatabase();
    renderAdminLocationsTable();
    renderAdminSequenceList();
    renderAdminStatusGrid();
    showToast("Restored all 44 ARMIET default locations", "fa-rotate-left");
});

// --- URL DEEP LINKING ---
function checkUrlParameters() {
    const params = new URLSearchParams(window.location.search);
    const startParam = params.get("start");
    const destParam = params.get("dest");
    if (!startParam && !destParam) return;

    const startLoc = startParam ? findLocation(startParam) : null;
    const destLoc = destParam ? findLocation(destParam) : null;

    if (startLoc && startSelect) startSelect.value = startLoc.name;
    if (destLoc && destinationSelect) destinationSelect.value = destLoc.name;

    if (startLoc && destLoc) {
        calculateRoute();
    } else if (startParam || destParam) {
        showToast("One or more shared route locations were not found.", "fa-circle-exclamation");
    }
}

// --- INITIALIZATION ---
async function hydrateFromServer() {
    const session = await AuthService.checkSession();
    state.isAdminAuthenticated = session.authenticated;
    state.adminUser = session.user;
    updateAdminNavState();
    updateAuthNoticeUI();

    if (!AuthService.backendConnected) return;

    const [locRes, noticeRes] = await Promise.all([
        AuthService.request("/api/locations", { method: "GET" }),
        AuthService.request("/api/notices", { method: "GET" })
    ]);

    if (locRes.ok && Array.isArray(locRes.data.locations)) {
        const check = validateLocationsArray(locRes.data.locations);
        if (check.valid) {
            locations = check.locations;
            safeStorageSet(STORAGE_KEYS.locations, JSON.stringify(locations));
        }
    }
    if (noticeRes.ok && Array.isArray(noticeRes.data.notices)) {
        campusNotices = validateNoticesArray(noticeRes.data.notices);
        safeStorageSet(STORAGE_KEYS.notices, JSON.stringify(campusNotices));
        updateBroadcastBanner();
    }
}

async function initApp() {
    syncMapRoomElements();
    updateMapStatusDots();
    populateSelects();
    renderDirectory();
    updateHeroAndStats();
    applyZoom();
    switchFloor("ground", true);
    checkUrlParameters();

    await hydrateFromServer();
    syncMapRoomElements();
    updateMapStatusDots();
    populateSelects();
    refreshDirectoryView();
    updateHeroAndStats();
    updateDashboardKpis();
}

initApp();
