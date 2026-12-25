# CampusConnect – ARMIET Smart Campus Navigation

CampusConnect is a responsive, two-floor interactive campus navigation web application and secure admin portal for **Alamuri Ratnamala Institute of Engineering & Technology (ARMIET)** (DTE Code: 3219).

## Quick Start (With Secure Admin Backend)

Requires **Node.js 18+** (uses built-in modules only — zero `npm install` required).

1. **Create your administrator account** (interactive, stores a salted `scrypt` hash in `server/data/users.json`, which is `.gitignore`d):
   ```powershell
   cd "d:\deeptibhere0709\campus navigation"
   node server/setup-admin.js
   ```
   Choose your own username (3–32 characters) and password (10+ characters). No default password exists in the code.

2. **Start the server:**
   ```powershell
   node server/server.js
   ```

3. **Open in your browser:**
   ```text
   http://127.0.0.1:3000
   ```
   - Public navigation (search, two-floor map, Dijkstra routing, directory) works for everyone.
   - Click **Admin** in the navbar and sign in with the account you created in Step 1.

> **Offline / static mode:** You can still open `public/index.html` directly for public campus navigation; admin sign-in stays safely locked until the server is running.

---

## Project Structure

```text
campus navigation/
├── public/                     # Static frontend published by Netlify & served by Node.js
│   ├── index.html              # Semantic, accessible HTML structure
│   ├── style.css               # Clean university UI design system & responsive layouts
│   └── script.js               # Wayfinding engine, directory, XSS-safe DOM, AuthService
├── server/
│   ├── server.js               # Zero-dependency Node.js HTTP server & API (serves public/)
│   ├── setup-admin.js          # Interactive CLI to create/update salted scrypt admin hash
│   ├── default-locations.json  # Official 44 ARMIET default locations
│   └── data/                   # Runtime persistence (users.json is gitignored)
├── netlify.toml                # Netlify config (publishes public/ only + security headers)
├── .gitignore                  # Excludes secrets, env files, Netlify cache, and temp files
├── .gitattributes              # Git line-ending configuration
└── README.md                   # Documentation
```

## Features

### 1. Public Navigation
- **Search-Focused Homepage:** Instant keyboard-accessible search (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`), popular destination tags, and light/dark theme toggle.
- **Interactive Two-Floor Map:** All **44 preserved locations** (24 Ground Floor `L00`, 20 First Floor `L01`), zero-overlap marker layout, zoom (80%–150%), desktop drag-to-pan, and mobile swipe scrolling.
- **Dijkstra Corridor Pathfinding:** Routes along measured hallway centerlines, compares both **West Stairs** and **East Stairs** for cross-floor trips, supports elevator preference (with an honest note that Ground Floor lift lobby coordinates are pending verification), proportional distance/time estimates, voice readout, and shareable `?start=...&dest=...` URLs.
- **Synchronized Directory:** Search-as-you-type, category filters (`All`, `Labs`, `Classrooms`, `Offices`, `Common Areas`, `Stairs & Lift`, `Other`), floor filter, **Clear Filters**, live count, status badges, and direct **Details** / **Navigate** actions.

### 2. Security & Backend API
- **Password hashing:** Per-user random salt with `scrypt` (`N=16384, r=8, p=1`) compared with `crypto.timingSafeEqual`.
- **Sessions:** Opaque 256-bit tokens stored server-side in `HttpOnly; SameSite=Strict` cookies (`Secure` automatically enabled when `NODE_ENV=production` or `COOKIE_SECURE=true`).
- **CSRF protection:** Random per-session token required in `X-CSRF-Token` on all `POST`/`PUT`/`PATCH`/`DELETE` requests.
- **Rate limiting:** Blocks repeated failed login attempts per IP (5 failures per 15-minute window → HTTP `429`).
- **Static allowlist:** Only allowlisted frontend assets inside `public/` are served (with path-containment verification); `server/`, `.git/`, `.env`, `netlify.toml`, and `users.json` are never exposed.
- **Atomic writes & validation:** All room and announcement updates validate schemas server-side and persist atomically to `server/data/`.

### API Endpoints
- Public: `GET /api/health`, `GET /api/locations`, `GET /api/notices`
- Auth: `GET /api/auth/session`, `POST /api/auth/login`, `POST /api/auth/logout`
- Admin (session cookie + CSRF header required):
  - `POST /api/locations`, `PUT /api/locations/:name`, `DELETE /api/locations/:name`
  - `PATCH /api/locations/:name/status`
  - `PUT /api/locations-order`, `POST /api/locations/import`, `POST /api/locations/reset`
  - `POST /api/notices`, `PATCH /api/notices/:id`, `DELETE /api/notices/:id`

## Production Deployment Notes
- **Netlify (frontend):** `netlify.toml` is configured with `publish = "public"`, so Netlify only uploads and publishes the static frontend files inside `public/`. Backend code (`server/`), setup scripts, and `server/data/users.json` are never published.
- **Backend hosting (required for Admin Login & persistence):** Netlify serves static files only and does not run the persistent Node.js server in `server/server.js`. Deploy `server/` separately on a Node.js host (e.g., Render, Railway, Fly.io, or a VPS) behind HTTPS with `NODE_ENV=production` (or `COOKIE_SECURE=true`) so session cookies carry the `Secure` flag, and set `HOST=0.0.0.0` if required by the host.
- **Connecting frontend to backend on Netlify:** Uncomment the `[[redirects]]` block in `netlify.toml` and replace the placeholder URL with your deployed backend URL so `/api/*` requests proxy same-origin (preserving `HttpOnly; SameSite=Strict` session cookies and CSRF protection).
- Rotate credentials anytime by re-running `node server/setup-admin.js`.
- Verify physical coordinates for the Ground Floor Lift Lobby on campus if you wish to add a dedicated Ground Floor elevator marker.

## Institution Details
**Institution:** Alamuri Ratnamala Institute of Engineering & Technology (ARMIET)  
**Location:** A.S. Rao Nagar, Sapgaon, Taluka Shahapur, District Thane – 421 601, Maharashtra, India.  
**DTE Code:** 3219
