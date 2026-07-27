import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { dashboardApi } from '../../api/dashboardApi'
import Spinner from '../../components/ui/Spinner'
import Badge from '../../components/ui/Badge'
import Alert from '../../components/ui/Alert'
import { formatDate } from '../../utils/formatters'

const LINKS = [
  { to: '/employer/dashboard', label: 'Overview', end: true },
  { to: '/employer/jobs', label: 'My Jobs' },
  { to: '/employer/jobs/new', label: 'Create Job' },
  { to: '/employer/applicants', label: 'Applicants' },
  { to: '/employer/company', label: 'Company Profile' },
]

export default function EmployerDashboard() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    dashboardApi.employer()
      .then(({ data }) => setData(data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load dashboard'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <DashboardLayout title="Employer Dashboard" links={LINKS}>
      {loading ? <Spinner size="lg" /> : error ? (
        <div className="space-y-4">
          <Alert message={error} />
          <Link to="/employer/company" className="btn-primary inline-flex">Create Company Profile</Link>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Jobs" value={data.totalJobs} />
            <StatCard label="Active Jobs" value={data.activeJobs} />
            <StatCard label="Closed Jobs" value={data.closedJobs} />
            <StatCard label="Total Applicants" value={data.totalApplicants} />
          </div>

          <div className="flex gap-3">
            <Link to="/employer/jobs/new" className="btn-primary">+ Post a New Job</Link>
            <Link to="/employer/jobs" className="btn-outline">Manage Jobs</Link>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800">Recent Applications</h3>
              <Link to="/employer/applicants" className="text-sm text-primary-700 font-medium hover:underline">View all</Link>
            </div>
            {data.recentApplications.length === 0 ? (
              <p className="text-sm text-slate-500">No applications yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {data.recentApplications.map((app) => (
                  <div key={app.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium text-slate-800 truncate">{app.candidateName}</p>
                      <p className="text-xs text-slate-500">Applied to {app.jobTitle} · {formatDate(app.appliedAt)}</p>
                    </div>
                    <Badge status={app.status} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}

function StatCard({ label, value }) {
  return (
    <div className="card p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-bold mt-1 text-slate-900">{value}</p>
    </div>
  )
}
