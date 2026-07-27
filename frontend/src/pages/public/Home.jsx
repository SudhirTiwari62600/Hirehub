import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { jobsApi } from '../../api/jobsApi'
import { companiesApi } from '../../api/companiesApi'
import { savedJobsApi } from '../../api/savedJobsApi'
import { useAuth } from '../../context/AuthContext'
import JobCard from '../../components/jobs/JobCard'
import Spinner from '../../components/ui/Spinner'

const CATEGORIES = [
  { name: 'Engineering', icon: '💻' },
  { name: 'Design', icon: '🎨' },
  { name: 'Marketing', icon: '📈' },
  { name: 'Sales', icon: '🤝' },
  { name: 'Finance', icon: '💰' },
  { name: 'Human Resources', icon: '🧑‍🤝‍🧑' },
  { name: 'Product', icon: '🚀' },
  { name: 'Customer Support', icon: '🎧' },
]

export default function Home() {
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [featuredJobs, setFeaturedJobs] = useState([])
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    async function load() {
      try {
        const [jobsRes, companiesRes] = await Promise.all([
          jobsApi.search({ page: 0, size: 6, sortBy: 'createdAt', sortDir: 'desc' }),
          companiesApi.getAll(),
        ])
        setFeaturedJobs(jobsRes.data.content)
        setCompanies(companiesRes.data.slice(0, 8))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (keyword) params.set('keyword', keyword)
    if (location) params.set('location', location)
    navigate(`/jobs?${params.toString()}`)
  }

  const handleSave = async (jobId) => {
    if (!isAuthenticated) return navigate('/login')
    await savedJobsApi.save(jobId)
    setFeaturedJobs((jobs) => jobs.map((j) => (j.id === jobId ? { ...j, saved: true } : j)))
  }

  const handleUnsave = async (jobId) => {
    await savedJobsApi.remove(jobId)
    setFeaturedJobs((jobs) => jobs.map((j) => (j.id === jobId ? { ...j, saved: false } : j)))
  }

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Find Jobs. Hire Talent. <span className="text-primary-200">Faster.</span>
          </h1>
          <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">
            HireHub connects ambitious candidates with companies building the future.
          </p>

          <form onSubmit={handleSearch} className="mt-8 max-w-2xl mx-auto bg-white rounded-xl p-2 flex flex-col sm:flex-row gap-2 shadow-xl">
            <input
              className="flex-1 rounded-lg px-4 py-3 text-slate-800 text-sm focus:outline-none"
              placeholder="Job title, skills, or company"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <input
              className="flex-1 rounded-lg px-4 py-3 text-slate-800 text-sm focus:outline-none border-t sm:border-t-0 sm:border-l border-slate-100"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <button type="submit" className="btn-primary px-6">Search Jobs</button>
          </form>

          <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm text-primary-100">
            <span>Popular:</span>
            {['React Developer', 'Java Backend', 'Product Manager', 'UI/UX Designer'].map((t) => (
              <Link key={t} to={`/jobs?keyword=${encodeURIComponent(t)}`} className="underline hover:text-white">
                {t}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Popular Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={`/jobs?category=${encodeURIComponent(cat.name)}`}
              className="card p-5 text-center hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <div className="text-sm font-medium text-slate-700">{cat.name}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured / Latest Jobs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Latest Jobs</h2>
          <Link to="/jobs" className="text-sm font-semibold text-primary-700 hover:underline">View all →</Link>
        </div>
        {loading ? <Spinner /> : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} onSave={handleSave} onUnsave={handleUnsave} />
            ))}
            {featuredJobs.length === 0 && (
              <p className="text-slate-500 col-span-full text-center py-10">No jobs posted yet. Check back soon!</p>
            )}
          </div>
        )}
      </section>

      {/* Top Companies */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Top Companies Hiring</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {companies.map((c) => (
            <Link key={c.id} to={`/jobs?company=${encodeURIComponent(c.name)}`} className="card p-5 flex flex-col items-center gap-2 hover:shadow-md">
              <div className="w-14 h-14 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center font-bold text-xl overflow-hidden">
                {c.logo ? <img src={c.logo} alt={c.name} className="w-full h-full object-cover" /> : c.name.charAt(0)}
              </div>
              <span className="text-sm font-medium text-slate-700 text-center line-clamp-1">{c.name}</span>
              <span className="text-xs text-slate-400">{c.activeJobsCount} open roles</span>
            </Link>
          ))}
          {companies.length === 0 && (
            <p className="text-slate-500 col-span-full text-center py-6">No companies yet.</p>
          )}
        </div>
      </section>

      {/* Why Choose HireHub */}
      <section className="bg-slate-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Why Choose HireHub</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: 'Verified Employers', desc: 'Every company profile is reviewed to keep listings genuine.' },
              { title: 'Smart Filters', desc: 'Narrow down roles by salary, experience, location, and more.' },
              { title: 'Fast Applications', desc: 'Apply with one click using your saved profile and resume.' },
            ].map((f) => (
              <div key={f.title} className="card p-6">
                <h3 className="font-semibold text-slate-800 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="card p-10 bg-primary-50 border-primary-100 text-center">
          <h3 className="text-xl font-bold text-slate-900">Get the best jobs in your inbox</h3>
          <p className="text-sm text-slate-500 mt-1">Join thousands of professionals getting curated job alerts weekly.</p>
          <form className="mt-5 max-w-md mx-auto flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input className="input" placeholder="you@example.com" type="email" required />
            <button className="btn-primary shrink-0">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  )
}
