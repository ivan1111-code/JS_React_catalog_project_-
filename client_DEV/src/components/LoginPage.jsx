import { useState } from "react"
import { useAuth } from "../store/auth"

const LoginPage = ({ navigate }) => {
    const { login, loading, error } = useAuth()
    const [form, setForm] = useState({ login: "", password: "" })

    const submit = async (e) => {
        e.preventDefault()
        const ok = await login(form.login, form.password)
        if (ok) navigate("products")
    }

    return (
        <div className="page">
            <form className="form" onSubmit={submit}>
                <h1 className="form-title">Login</h1>

                {error && <div className="error">{error}</div>}

                <label className="label">
                    Login
                    <input
                        className="input"
                        value={form.login}
                        onChange={(e) => setForm({ ...form, login: e.target.value })}
                    />
                </label>

                <label className="label">
                    Password
                    <input
                        className="input"
                        type="password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                </label>

                <button className="btn btn-primary" disabled={loading}>
                    {loading ? "Loading..." : "Login"}
                </button>

                <p className="form-hint">
                    No account?{" "}
                    <button
                        type="button"
                        className="link"
                        onClick={() => navigate("register")}
                    >
                        Register
                    </button>
                </p>
            </form>
        </div>
    )
}

export default LoginPage