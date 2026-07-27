import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { dashboardApi } from '../../api/dashboardApi'
import Spinner from '../../components/ui/Spinner'
import Badge from '../../components/ui/Badge'
import { formatDate } from '../../utils/formatters'

const LINKS = [
  { to: '/candidate/dashboard', label: 'Overview', end: true },
  { to: '/candidate/profile', label: 'My Profile' },
  { to: '/candidate/applied-jobs', label: 'Applied Jobs' },
  { to: '/candidate/saved-jobs', label: 'Saved Jobs' },
]

export default function CandidateDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    dashboardApi.candidate().then(({ data }) => setData(data)).finally(() => setLoading(false))
  }, [])

  return (
    <DashboardLayout title="Candidate Dashboard" links={LINKS}>
      {loading ? <Spinner size="lg" /> : (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Applications" value={data.totalApplications} />
            <StatCard label="Saved Jobs" value={data.savedJobsCount} />
            <StatCard label="Resume Status" value={data.resumeUploaded ? 'Uploaded' : 'Missing'} highlight={!data.resumeUploaded} />
            <StatCard label="Profile Completion" value={`${data.profileCompletion}%`} />
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800">Recent Applications</h3>
              <Link to="/candidate/applied-jobs" className="text-sm text-primary-700 font-medium hover:underline">View all</Link>
            </div>
            {data.recentApplications.length === 0 ? (
              <p className="text-sm text-slate-500">You haven't applied to any jobs yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {data.recentApplications.map((app) => (
                  <div key={app.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <Link to={`/jobs/${app.jobId}`} className="font-medium text-slate-800 hover:text-primary-700 truncate block">
                        {app.jobTitle}
                      </Link>
                      <p className="text-xs text-slate-500">{app.companyName} · Applied {formatDate(app.appliedAt)}</p>
                    </div>
                    <Badge status={app.status} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {!data.resumeUploaded && (
            <div className="card p-6 bg-amber-50 border-amber-200">
              <p className="text-sm text-amber-800">
                Your resume isn't uploaded yet. <Link to="/candidate/profile" className="font-semibold underline">Add it now</Link> so employers can review your application.
              </p>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  )
}

function StatCard({ label, value, highlight }) {
  return (
    <div className={`card p-5 ${highlight ? 'border-amber-200 bg-amber-50' : ''}`}>
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${highlight ? 'text-amber-700' : 'text-slate-900'}`}>{value}</p>
    </div>
  )
}
