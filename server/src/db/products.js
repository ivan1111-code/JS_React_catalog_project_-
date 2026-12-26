const { getDb } = require("./index")

const createProduct = (data) => {
    const stmt = getDb().prepare(`
        INSERT INTO products (category_id, name, description, price, stock)
        VALUES (?, ?, ?, ?, ?)
    `)
    const info = stmt.run(
        data.category_id ?? null,
        data.name,
        data.description ?? null,
        data.price,
        data.stock ?? 0
    )
    return info.lastInsertRowid
}

const getProductById = (id) => {
    return getDb().prepare("SELECT * FROM products WHERE id = ?").get(id)
}

const getAllProducts = () => {
    return getDb().prepare("SELECT * FROM products ORDER BY id").all()
}

const getProductsByCategory = (categoryId) => {
    return getDb().prepare(`
        SELECT * FROM products WHERE category_id = ? ORDER BY id
    `).all(categoryId)
}

const updateProduct = (id, data) => {
    const current = getProductById(id)
    if (!current) return false

    const stmt = getDb().prepare(`
        UPDATE products
        SET category_id = ?, name = ?, description = ?, price = ?, stock = ?
        WHERE id = ?
    `)
    const info = stmt.run(
        data.category_id ?? current.category_id,
        data.name ?? current.name,
        data.description ?? current.description,
        data.price ?? current.price,
        data.stock ?? current.stock,
        id
    )
    return info.changes > 0
}

const deleteProduct = (id) => {
    return getDb().prepare("DELETE FROM products WHERE id = ?").run(id).changes > 0
}

module.exports = {
    createProduct,
    getProductById,
    getAllProducts,
    getProductsByCategory,
    updateProduct,
    deleteProduct,
}