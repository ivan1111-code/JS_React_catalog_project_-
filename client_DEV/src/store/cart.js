import { create } from "zustand"
import { api } from "../api"

export const useCart = create((set, get) => ({
    items: [],
    loading: false,
    error: null,

    fetchCart: async (userId) => {
        set({ loading: true, error: null })
        try {
            const items = await api.getCart(userId)
            set({ items, loading: false })
        } catch (err) {
            set({ error: err.message, loading: false })
        }
    },

    add: async (userId, productId, quantity = 1) => {
        try {
            await api.postCartItem(userId, productId, quantity)
            await get().fetchCart(userId)
        } catch (err) {
            set({ error: err.message })
        }
    },

    update: async (userId, id, quantity) => {
        try {
            await api.putCartItem(id, quantity)
            await get().fetchCart(userId)
        } catch (err) {
            set({ error: err.message })
        }
    },

    remove: async (userId, id) => {
        try {
            await api.deleteCartItem(id)
            await get().fetchCart(userId)
        } catch (err) {
            set({ error: err.message })
        }
    },

    clear: async (userId) => {
        try {
            await api.clearCart(userId)
            set({ items: [] })
        } catch (err) {
            set({ error: err.message })
        }
    },

    total: () => {
        return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    },

    count: () => {
        return get().items.reduce((sum, i) => sum + i.quantity, 0)
    },
}))