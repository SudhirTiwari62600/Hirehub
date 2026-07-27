import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { user, isAuthenticated, isCandidate, isEmployer, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const dashboardPath = isEmployer ? '/employer/dashboard' : '/candidate/dashboard'

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-xl text-primary-700">
          <span className="w-8 h-8 rounded-lg bg-primary-600 text-white flex items-center justify-center text-sm">H</span>
          HireHub
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link to="/jobs" className="hover:text-primary-700">Find Jobs</Link>
          <Link to="/companies" className="hover:text-primary-700">Companies</Link>
          <Link to="/about" className="hover:text-primary-700">About</Link>
          <Link to="/contact" className="hover:text-primary-700">Contact</Link>
          {isEmployer && <Link to="/employer/jobs/new" className="hover:text-primary-700">Post a Job</Link>}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link to={dashboardPath} className="btn-secondary">Dashboard</Link>
              <button onClick={handleLogout} className="btn-outline">Logout</button>
              <span className="text-sm text-slate-500">Hi, {user?.name?.split(' ')[0]}</span>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-outline">Login</Link>
              <Link to="/register" className="btn-primary">Sign Up</Link>
            </>
          )}
        </div>

        <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 px-4 py-4 space-y-3 bg-white">
          <Link to="/jobs" className="block text-sm font-medium text-slate-700" onClick={() => setMenuOpen(false)}>Find Jobs</Link>
          <Link to="/companies" className="block text-sm font-medium text-slate-700" onClick={() => setMenuOpen(false)}>Companies</Link>
          <Link to="/about" className="block text-sm font-medium text-slate-700" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/contact" className="block text-sm font-medium text-slate-700" onClick={() => setMenuOpen(false)}>Contact</Link>
          {isAuthenticated ? (
            <>
              <Link to={dashboardPath} className="block text-sm font-medium text-primary-700" onClick={() => setMenuOpen(false)}>Dashboard</Link>
              <button onClick={handleLogout} className="text-sm font-medium text-red-600">Logout</button>
            </>
          ) : (
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="btn-outline flex-1 justify-center" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="btn-primary flex-1 justify-center" onClick={() => setMenuOpen(false)}>Sign Up</Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
