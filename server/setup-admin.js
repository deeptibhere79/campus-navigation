#!/usr/bin/env node
"use strict";

/*
 * CampusConnect Admin Account Setup CLI
 * Generates a salted scrypt password hash and saves it to server/data/users.json.
 * Plaintext passwords are never stored, logged, or embedded in frontend code.
 */

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const readline = require("readline");

const DATA_DIR = path.join(__dirname, "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString("hex");
    const derived = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 }).toString("hex");
    return `scrypt$16384$8$1$${salt}$${derived}`;
}

function readUsers() {
    if (!fs.existsSync(USERS_FILE)) return [];
    try {
        const parsed = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function writeUsersAtomic(users) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = `${USERS_FILE}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(users, null, 2), { mode: 0o600 });
    fs.renameSync(tmp, USERS_FILE);
}

function askQuestion(query) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    return new Promise(resolve => {
        rl.question(query, answer => {
            rl.close();
            resolve(answer);
        });
    });
}

function askHidden(query) {
    return new Promise(resolve => {
        const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
        process.stdout.write(query);
        const origWrite = rl._writeToOutput;
        rl._writeToOutput = function (str) {
            if (str.includes("\n") || str.includes("\r")) {
                origWrite.call(rl, str);
            } else {
                origWrite.call(rl, "*");
            }
        };
        rl.question("", answer => {
            rl._writeToOutput = origWrite;
            rl.close();
            process.stdout.write("\n");
            resolve(answer);
        });
    });
}

async function main() {
    let username = (process.env.CAMPUSCONNECT_ADMIN_USER || "").trim();
    let password = process.env.CAMPUSCONNECT_ADMIN_PASS || "";

    if (!username) {
        username = (await askQuestion("Enter admin username (3-32 chars, letters/numbers/_/-): ")).trim();
    }
    if (!/^[a-zA-Z0-9_-]{3,32}$/.test(username)) {
        console.error("Invalid username. Use 3-32 characters containing only letters, numbers, _ or -.");
        process.exit(1);
    }

    if (!password) {
        password = await askHidden("Enter admin password (minimum 10 characters): ");
        const confirm = await askHidden("Confirm admin password: ");
        if (password !== confirm) {
            console.error("Passwords do not match.");
            process.exit(1);
        }
    }

    if (password.length < 10) {
        console.error("Password must be at least 10 characters long.");
        process.exit(1);
    }

    const users = readUsers();
    const record = {
        username,
        role: "admin",
        passwordHash: hashPassword(password),
        updatedAt: new Date().toISOString()
    };

    const existingIdx = users.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
    if (existingIdx !== -1) {
        users[existingIdx] = record;
        console.log(`Updated admin account "${username}" in server/data/users.json.`);
    } else {
        users.push(record);
        console.log(`Created admin account "${username}" in server/data/users.json.`);
    }

    writeUsersAtomic(users);
    console.log("Start the server with: node server/server.js");
}

main().catch(err => {
    console.error("Setup failed:", err.message);
    process.exit(1);
});
