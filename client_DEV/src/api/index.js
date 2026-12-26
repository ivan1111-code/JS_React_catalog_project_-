const BASE = "/api"

const request = async (path, options = {}) => {
    const token = localStorage.getItem("token")

    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {}),
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`
    }

    const res = await fetch(`${BASE}${path}`, { ...options, headers })

    if (res.status === 204) return null

    const data = await res.json().catch(() => null)

    if (!res.ok) {
        throw new Error(data?.error || `Request failed: ${res.status}`)
    }

    return data
}

export const api = {
    login: (login, password) =>
        request("/login", {
            method: "POST",
            body: JSON.stringify({ login, password }),
        }),

    register: (login, password, name) =>
        request("/user", {
            method: "POST",
            body: JSON.stringify({ login, password, name }),
        }),

    getUser: (id) => request(`/user/${id}`),

    getUsers: () => request("/users"),

    putUser: (id, data) =>
        request(`/user/${id}`, {
            method: "PUT",
            body: JSON.stringify(data),
        }),

    deleteUser: (id) =>
        request(`/user/${id}`, { method: "DELETE" }),

    getProducts: () => request("/products"),

    getProductsByCategory: (categoryId) =>
        request(`/products/category/${categoryId}`),

    getProduct: (id) => request(`/products/${id}`),

    postProduct: (data) =>
        request("/products", {
            method: "POST",
            body: JSON.stringify(data),
        }),

    putProduct: (id, data) =>
        request(`/products/${id}`, {
            method: "PUT",
            body: JSON.stringify(data),
        }),

    deleteProduct: (id) =>
        request(`/products/${id}`, { method: "DELETE" }),

    getCart: (userId) => request(`/cart/${userId}`),

    postCartItem: (user_id, product_id, quantity = 1) =>
        request("/cart", {
            method: "POST",
            body: JSON.stringify({ user_id, product_id, quantity }),
        }),

    putCartItem: (id, quantity) =>
        request(`/cart/${id}`, {
            method: "PUT",
            body: JSON.stringify({ quantity }),
        }),

    deleteCartItem: (id) =>
        request(`/cart/${id}`, { method: "DELETE" }),

    clearCart: (userId) =>
        request(`/cart/user/${userId}`, { method: "DELETE" }),

    getOrdersByUser: (userId) => request(`/orders/user/${userId}`),

    getAllOrders: () => request("/orders"),

    getOrder: (id) => request(`/order/${id}`),

    postOrder: (user_id, address) =>
        request("/order", {
            method: "POST",
            body: JSON.stringify({ user_id, address }),
        }),

    putOrderStatus: (id, status) =>
        request(`/order/${id}/status`, {
            method: "PUT",
            body: JSON.stringify({ status }),
        }),

    cancelOrder: (id) =>
        request(`/order/${id}/cancel`, { method: "POST" }),

    deleteOrder: (id) =>
        request(`/order/${id}`, { method: "DELETE" }),
} 