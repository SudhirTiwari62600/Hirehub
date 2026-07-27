import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 font-extrabold text-xl text-white mb-3">
            <span className="w-8 h-8 rounded-lg bg-primary-600 text-white flex items-center justify-center text-sm">H</span>
            HireHub
          </div>
          <p className="text-sm text-slate-400">Find jobs. Hire talent. Faster.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3 text-sm">For Candidates</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/jobs" className="hover:text-white">Browse Jobs</Link></li>
            <li><Link to="/register" className="hover:text-white">Create Account</Link></li>
            <li><Link to="/candidate/dashboard" className="hover:text-white">My Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3 text-sm">For Employers</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/employer/jobs/new" className="hover:text-white">Post a Job</Link></li>
            <li><Link to="/employer/dashboard" className="hover:text-white">Employer Dashboard</Link></li>
            <li><Link to="/companies" className="hover:text-white">Browse Companies</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3 text-sm">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} HireHub. All rights reserved.
      </div>
    </footer>
  )
}
