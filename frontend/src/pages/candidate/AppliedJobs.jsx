import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { applicationsApi } from '../../api/applicationsApi'
import Spinner from '../../components/ui/Spinner'
import Badge from '../../components/ui/Badge'
import EmptyState from '../../components/ui/EmptyState'
import { formatDate } from '../../utils/formatters'

const LINKS = [
  { to: '/candidate/dashboard', label: 'Overview' },
  { to: '/candidate/profile', label: 'My Profile' },
  { to: '/candidate/applied-jobs', label: 'Applied Jobs', end: true },
  { to: '/candidate/saved-jobs', label: 'Saved Jobs' },
]

export default function AppliedJobs() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [withdrawingId, setWithdrawingId] = useState(null)

  const load = () => {
    setLoading(true)
    applicationsApi.getAll().then(({ data }) => setApplications(data)).finally(() => setLoading(false))
  }

  useEffect(load, [])

  const handleWithdraw = async (id) => {
    if (!window.confirm('Withdraw this application? This cannot be undone.')) return
    setWithdrawingId(id)
    try {
      await applicationsApi.withdraw(id)
      setApplications((apps) => apps.filter((a) => a.id !== id))
    } finally {
      setWithdrawingId(null)
    }
  }

  return (
    <DashboardLayout title="Applied Jobs" links={LINKS}>
      {loading ? <Spinner size="lg" /> : applications.length === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Jobs you apply to will show up here so you can track their status."
          action={<Link to="/jobs" className="btn-primary">Browse Jobs</Link>}
        />
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app.id} className="card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <Link to={`/jobs/${app.jobId}`} className="font-semibold text-slate-900 hover:text-primary-700">
                  {app.jobTitle}
                </Link>
                <p className="text-sm text-slate-500">{app.companyName}</p>
                <p className="text-xs text-slate-400 mt-1">Applied on {formatDate(app.appliedAt)}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Badge status={app.status} />
                {(app.status === 'APPLIED' || app.status === 'SHORTLISTED') && (
                  <button
                    onClick={() => handleWithdraw(app.id)}
                    disabled={withdrawingId === app.id}
                    className="text-sm font-medium text-red-600 hover:underline"
                  >
                    {withdrawingId === app.id ? 'Withdrawing...' : 'Withdraw'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
