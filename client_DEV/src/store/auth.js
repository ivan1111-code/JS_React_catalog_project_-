import { create } from "zustand"
import { api } from "../api"

const parseToken = (token) => {
    if (!token) return null
    try {
        const payload = JSON.parse(atob(token.split(".")[1]))
        return payload
    } catch {
        return null
    }
}

export const useAuth = create((set, get) => ({
    token: localStorage.getItem("token"),
    user: parseToken(localStorage.getItem("token")),
    loading: false,
    error: null,

    login: async (login, password) => {
        set({ loading: true, error: null })
        try {
            const { token } = await api.login(login, password)
            localStorage.setItem("token", token)
            const user = parseToken(token)
            set({ token, user, loading: false })
            return true
        } catch (err) {
            set({ error: err.message, loading: false })
            return false
        }
    },

    register: async (login, password, name) => {
        set({ loading: true, error: null })
        try {
            await api.register(login, password, name)
            set({ loading: false })
            return true
        } catch (err) {
            set({ error: err.message, loading: false })
            return false
        }
    },

    logout: () => {
        localStorage.removeItem("token")
        set({ token: null, user: null })
    },

    isAdmin: () => get().user?.is_admin === 1,
}))