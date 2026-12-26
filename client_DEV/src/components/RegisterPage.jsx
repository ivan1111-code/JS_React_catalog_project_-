import { useState } from "react"
import { useAuth } from "../store/auth"

const RegisterPage = ({ navigate }) => {
    const { register, loading, error } = useAuth()
    const [form, setForm] = useState({ login: "", password: "", name: "" })

    const submit = async (e) => {
        e.preventDefault()
        const ok = await register(form.login, form.password, form.name)
        if (ok) navigate("login")
    }

    return (
        <div className="page">
            <form className="form" onSubmit={submit}>
                <h1 className="form-title">Register</h1>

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
                    Name
                    <input
                        className="input"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                    {loading ? "Loading..." : "Register"}
                </button>

                <p className="form-hint">
                    Already have an account?{" "}
                    <button
                        type="button"
                        className="link"
                        onClick={() => navigate("login")}
                    >
                        Login
                    </button>
                </p>
            </form>
        </div>
    )
}

export default RegisterPage