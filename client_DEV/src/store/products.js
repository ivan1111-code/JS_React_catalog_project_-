import { create } from "zustand"
import { api } from "../api"

export const useProducts = create((set) => ({
    products: [],
    product: null,
    loading: false,
    error: null,

    fetchProducts: async () => {
        set({ loading: true, error: null })
        try {
            const products = await api.getProducts()
            set({ products, loading: false })
        } catch (err) {
            set({ error: err.message, loading: false })
        }
    },

    fetchProduct: async (id) => {
        set({ loading: true, error: null, product: null })
        try {
            const product = await api.getProduct(id)
            set({ product, loading: false })
        } catch (err) {
            set({ error: err.message, loading: false })
        }
    },

    fetchByCategory: async (categoryId) => {
        set({ loading: true, error: null })
        try {
            const products = await api.getProductsByCategory(categoryId)
            set({ products, loading: false })
        } catch (err) {
            set({ error: err.message, loading: false })
        }
    },
}))