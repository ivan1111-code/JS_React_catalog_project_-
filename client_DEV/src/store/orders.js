import { create } from "zustand"
import { api } from "../api"

export const useOrders = create((set) => ({
    orders: [],
    order: null,
    loading: false,
    error: null,

    fetchOrders: async (userId) => {
        set({ loading: true, error: null })
        try {
            const orders = await api.getOrdersByUser(userId)
            set({ orders, loading: false })
        } catch (err) {
            set({ error: err.message, loading: false })
        }
    },

    fetchAllOrders: async () => {
        set({ loading: true, error: null })
        try {
            const orders = await api.getAllOrders()
            set({ orders, loading: false })
        } catch (err) {
            set({ error: err.message, loading: false })
        }
    },

    fetchOrder: async (id) => {
        set({ loading: true, error: null, order: null })
        try {
            const order = await api.getOrder(id)
            set({ order, loading: false })
        } catch (err) {
            set({ error: err.message, loading: false })
        }
    },

    create: async (userId, address) => {
        try {
            const order = await api.postOrder(userId, address)
            return order
        } catch (err) {
            set({ error: err.message })
            return null
        }
    },

    cancel: async (id) => {
        try {
            const order = await api.cancelOrder(id)
            set((state) => ({
                orders: state.orders.map((o) => (o.id === id ? order : o)),
                order: state.order?.id === id ? order : state.order,
            }))
        } catch (err) {
            set({ error: err.message })
        }
    },
}))