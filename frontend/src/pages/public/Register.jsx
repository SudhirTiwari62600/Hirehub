import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Alert from '../../components/ui/Alert'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'CANDIDATE', phone: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const update = (key, value) => setForm({ ...form, [key]: value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await register(form)
      navigate(user.role === 'EMPLOYER' ? '/employer/company' : '/candidate/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="card p-8">
        <h1 className="text-2xl font-bold text-slate-900 text-center">Create Your Account</h1>
        <p className="text-sm text-slate-500 text-center mt-1 mb-6">Join HireHub as a candidate or employer</p>

        {error && <div className="mb-4"><Alert message={error} /></div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">I am a</label>
            <div className="grid grid-cols-2 gap-3">
              {['CANDIDATE', 'EMPLOYER'].map((role) => (
                <button
                  type="button"
                  key={role}
                  onClick={() => update('role', role)}
                  className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                    form.role === role ? 'bg-primary-600 text-white border-primary-600' : 'border-slate-300 text-slate-600'
                  }`}
                >
                  {role === 'CANDIDATE' ? 'Candidate' : 'Employer'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">Full Name</label>
            <input required className="input" value={form.name} onChange={(e) => update('name', e.target.value)} />
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" required className="input" value={form.email} onChange={(e) => update('email', e.target.value)} />
          </div>
          <div>
            <label className="label">Phone</label>
            <input className="input" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" required minLength={6} className="input" value={form.password} onChange={(e) => update('password', e.target.value)} />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-sm text-slate-500 text-center mt-6">
          Already have an account? <Link to="/login" className="text-primary-700 font-semibold hover:underline">Login</Link>
        </p>
      </div>
    </div>
  )
}
