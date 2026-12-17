import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api, setAuthToken, setAuthUser } from '../lib/api'
import { Mail, Lock, User, AlertTriangle } from 'lucide-react'

const DEMO = {
  client: { username: 'client_john', password: 'clientpass123', role: 'client' },
  vet: { username: 'vet_jane', password: 'vetpass123', role: 'vet' },
}

export default function Login() {
  const [role, setRole] = useState('client')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await api.post('/api/auth/login/', { username, password })
      login(res.data.user, res.data.tokens)
      navigate(res.data.user.role === 'vet' ? '/vet/dashboard' : '/portal')
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid username or password.')
    } finally {
      setSubmitting(false)
    }
  }

  const autofill = (r) => {
    setRole(r)
    setUsername(DEMO[r].username)
    setPassword(DEMO[r].password)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mx-auto mb-3 text-white font-bold text-lg">VG</div>
            <h2 className="text-2xl font-bold text-ink">Welcome back</h2>
            <p className="text-muted">Sign in to your Vet Gerald, The Animal Dr account</p>
          </div>

          <div className="card p-6 space-y-5">
            <div className="flex gap-2">
              {['client', 'vet'].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 rounded-md text-sm font-semibold border transition ${role === r ? 'bg-primary text-white border-primary' : 'bg-white text-muted border-border'}`}
                >
                  {r === 'client' ? 'Pet / Farm Owner' : 'Vet Staff'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="label">Username</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input className="input pl-9" required value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="label">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input className="input pl-9" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
              </div>
              {error && <div className="text-sm text-emergency bg-emergency/10 p-3 rounded border border-emergency/30 flex items-start gap-2"><AlertTriangle className="w-4 h-4 mt-0.5" /><span>{error}</span></div>}
              <button type="submit" disabled={submitting} className="btn-primary w-full py-3 rounded-lg font-bold disabled:opacity-60 uppercase tracking-wider text-sm">
                {submitting ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div className="border-t border-border pt-5">
              <p className="text-sm text-muted text-center mb-3">Demo accounts — one-click autofill:</p>
              <div className="grid gap-2">
                <button onClick={() => autofill('client')} className="btn-ghost py-2 rounded-md text-sm text-left border border-border hover:bg-[#F3F2EC]">
                  Client: client_john / clientpass123
                </button>
                <button onClick={() => autofill('vet')} className="btn-ghost py-2 rounded-md text-sm text-left border border-border hover:bg-[#F3F2EC]">
                  Vet: vet_jane / vetpass123
                </button>
              </div>
            </div>

            <p className="text-center text-sm text-muted">New to Vet Gerald, The Animal Dr?{' '}
              <Link to="/signup" className="text-primary font-semibold hover:underline">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
