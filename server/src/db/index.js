const Database = require("better-sqlite3")

let db = null

const init = (filePath) => {
    if (db) return db
    db = new Database(filePath)
    db.pragma("foreign_keys = ON")
    return db
}

const getDb = () => {
    if (!db) throw new Error('DB not initialized. Call init() first.')
    return db
}

module.exports = { init, getDb }