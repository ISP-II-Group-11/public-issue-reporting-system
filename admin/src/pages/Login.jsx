import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Mail, Lock, Eye, EyeOff, Info } from "lucide-react"
import LoginHero from "../components/LoginHero"
import InputField from "../components/InputField"
import api from "../services/api.js"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const next = {}
    if (!email.trim()) next.email = 'Email is required'
    else if (!EMAIL_REGEX.test(email)) next.email = 'Enter a valid email address'
    if (!password) next.password = 'Password is required'
    else if (password.length < 6) next.password = 'Password must be at least 6 characters'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError("")
    if (!validate()) return

    setLoading(true)
    try {
      const res = await api.post("/auth/admin/login", { email, password })

      const storage = remember ? localStorage : sessionStorage
      localStorage.removeItem("adminToken")
      sessionStorage.removeItem("adminToken")
      storage.setItem("adminToken", res.data.data.adminAccessToken)

      navigate("/dashboard", { replace: true })
    } catch (error) {
      setFormError(error.response?.data?.message || "Can't connect to the server")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-2">
      <LoginHero />

      <div className="flex flex-col px-6 py-8">
        <div className="flex flex-1 items-center justify-center">
          <form onSubmit={handleSubmit} noValidate className="w-full max-w-sm">
            <h1 className="text-4xl font-bold text-brand">Welcome back</h1>
            <p className="mb-8 mt-1 text-xs text-slate-500">
              Log in to the Badulla MC admin dashboard.
            </p>

            {formError && (
              <div className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {formError}
              </div>
            )}

            <div className="space-y-4">
              <InputField
                id="email"
                label="Email"
                type="email"
                icon={Mail}
                placeholder="admin@example.lk"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />

              <InputField
                id="password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                icon={Lock}
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
                rightSlot={
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="text-slate-400 hover:text-brand"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-brand">
              <label className="flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded accent-brand"
                />
                Remember me
              </label>
              <button type="button" className="font-medium hover:underline">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-full bg-brand py-3 text-sm font-semibold text-white transition hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Logging in...' : 'Log in'}
            </button>

          </form>
        </div>

        <p className="mt-8 text-center text-[12px] text-slate-400 lg:text-left lg:pl-[calc(50%-12rem)]">
          © 2026 Badulla Municipal Council · Group 11, Uva Wellassa University
        </p>
      </div>
    </div>
  )
}