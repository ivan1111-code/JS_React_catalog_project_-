const { getDb } = require("./index")

const createUser = (login, password, name, isAdmin = 0) => {
    const stmt = getDb().prepare(`
        INSERT INTO users (login, password, name, is_admin)
        VALUES (?, ?, ?, ?)
    `)
    const info = stmt.run(login, password, name, isAdmin ? 1 : 0)
    return info.lastInsertRowid
}

const getUserById = (id) => {
    return getDb().prepare("SELECT * FROM users WHERE id = ?").get(id)
}

const getUserByLogin = (login) => {
    return getDb().prepare("SELECT * FROM users WHERE login = ?").get(login)
}

const getAllUsers = () => {
    return getDb().prepare("SELECT * FROM users ORDER BY id").all()
}

const updateUser = (id, data) => {
    const current = getUserById(id)
    if (!current) return false

    const stmt = getDb().prepare(`
        UPDATE users
        SET login = ?, password = ?, name = ?, is_admin = ?
        WHERE id = ?
    `)
    const info = stmt.run(
        data.login ?? current.login,
        data.password ?? current.password,
        data.name ?? current.name,
        data.is_admin ?? current.is_admin,
        id
    )
    return info.changes > 0
}

const deleteUser = (id) => {
    return getDb().prepare("DELETE FROM users WHERE id = ?").run(id).changes > 0
}

module.exports = {
    createUser,
    getUserById,
    getUserByLogin,
    getAllUsers,
    updateUser,
    deleteUser,
}