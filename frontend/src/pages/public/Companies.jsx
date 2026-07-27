import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { companiesApi } from '../../api/companiesApi'
import Spinner from '../../components/ui/Spinner'
import EmptyState from '../../components/ui/EmptyState'

export default function Companies() {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    companiesApi.getAll().then(({ data }) => setCompanies(data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <Spinner size="lg" />

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Companies Hiring on HireHub</h1>
      {companies.length === 0 ? (
        <EmptyState title="No companies yet" description="Check back soon as employers join HireHub." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {companies.map((c) => (
            <Link key={c.id} to={`/jobs?company=${encodeURIComponent(c.name)}`} className="card p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center font-bold text-xl overflow-hidden shrink-0">
                  {c.logo ? <img src={c.logo} alt={c.name} className="w-full h-full object-cover" /> : c.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900 truncate">{c.name}</h3>
                  <p className="text-sm text-slate-500 truncate">{c.location || 'Location not specified'}</p>
                </div>
              </div>
              <p className="text-sm text-slate-500 mt-3 line-clamp-2">{c.description || 'No description provided.'}</p>
              <p className="text-xs font-medium text-primary-700 mt-3">{c.activeJobsCount} open positions</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
