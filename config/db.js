const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
require('dotenv').config();

let dbInstance = null;

async function getDatabaseConnection() {
    if (dbInstance) return dbInstance;

    dbInstance = await open({
        filename: process.env.DATABASE_FILE || './database.sqlite',
        driver: sqlite3.Database
    });

    // Enforce relational integrity
    await dbInstance.get("PRAGMA foreign_keys = ON");

    // Dynamic schema execution
    await dbInstance.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT DEFAULT 'user',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            title TEXT NOT NULL,
            description TEXT,
            status TEXT DEFAULT 'pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );
    `);

    console.log("💾 SQLite Database initialized and synced successfully.");
    return dbInstance;
}

module.exports = { getDatabaseConnection };