const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const {
    createUser,
    getUserById,
    getUserByLogin,
    getAllUsers,
    updateUser,
    deleteUser: dbDeleteUser,
} = require("../db/users")

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret"

const getUsers = (req, res) => {
    res.json(getAllUsers())
}

const getUser = (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    const user = getUserById(id)
    if (!user) {
        return res.status(404).json({ error: "User not found" })
    }

    const { password, ...safe } = user
    res.json(safe)
}

const postUser = async (req, res) => {
    const { login, password, name } = req.body

    if (!login || !password || !name) {
        return res.status(400).json({ error: "login, password, name required" })
    }

    if (getUserByLogin(login)) {
        return res.status(409).json({ error: "Login already exists" })
    }

    const hash = await bcrypt.hash(password, 10)
    const id = createUser(login, hash, name, 0)

    const user = getUserById(id)
    const { password: _, ...safe } = user
    res.status(201).json(safe)
}

const postLogin = async (req, res) => {
    const { login, password } = req.body

    if (!login || !password) {
        return res.status(400).json({ error: "login and password required" })
    }

    const user = getUserByLogin(login)
    if (!user) {
        return res.status(401).json({ error: "Invalid credentials" })
    }

    const ok = await bcrypt.compare(password, user.password)
    if (!ok) {
        return res.status(401).json({ error: "Invalid credentials" })
    }

    const token = jwt.sign(
        { id: user.id, login: user.login, is_admin: user.is_admin },
        JWT_SECRET,
        { expiresIn: "7d" }
    )

    res.json({ token })
}

const putUser = async (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    const data = { ...req.body }
    if (data.password) {
        data.password = await bcrypt.hash(data.password, 10)
    }

    const ok = updateUser(id, data)
    if (!ok) {
        return res.status(404).json({ error: "User not found" })
    }

    const user = getUserById(id)
    const { password: _, ...safe } = user
    res.json(safe)
}

const deleteUser = (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "Invalid id" })
    }

    const ok = dbDeleteUser(id)
    if (!ok) {
        return res.status(404).json({ error: "User not found" })
    }

    res.status(204).end()
}

module.exports = {
    getUsers,
    getUser,
    postUser,
    postLogin,
    putUser,
    deleteUser,
}