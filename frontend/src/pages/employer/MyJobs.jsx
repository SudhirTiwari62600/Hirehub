import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { jobsApi } from '../../api/jobsApi'
import Spinner from '../../components/ui/Spinner'
import Badge from '../../components/ui/Badge'
import EmptyState from '../../components/ui/EmptyState'
import { formatDate, formatSalary, humanize } from '../../utils/formatters'

const LINKS = [
  { to: '/employer/dashboard', label: 'Overview' },
  { to: '/employer/jobs', label: 'My Jobs', end: true },
  { to: '/employer/jobs/new', label: 'Create Job' },
  { to: '/employer/applicants', label: 'Applicants' },
  { to: '/employer/company', label: 'Company Profile' },
]

export default function MyJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)

  const load = () => {
    setLoading(true)
    jobsApi.getMyJobs().then(({ data }) => setJobs(data)).finally(() => setLoading(false))
  }

  useEffect(load, [])

  const handleToggleStatus = async (job) => {
    setBusyId(job.id)
    const newStatus = job.status === 'ACTIVE' ? 'CLOSED' : 'ACTIVE'
    try {
      const { data } = await jobsApi.changeStatus(job.id, newStatus)
      setJobs((js) => js.map((j) => (j.id === job.id ? data : j)))
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job posting? This cannot be undone.')) return
    setBusyId(id)
    try {
      await jobsApi.remove(id)
      setJobs((js) => js.filter((j) => j.id !== id))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <DashboardLayout title="My Jobs" links={LINKS}>
      <div className="flex justify-end mb-4">
        <Link to="/employer/jobs/new" className="btn-primary">+ Post a New Job</Link>
      </div>

      {loading ? <Spinner size="lg" /> : jobs.length === 0 ? (
        <EmptyState
          title="No jobs posted yet"
          description="Create your first job posting to start receiving applications."
          action={<Link to="/employer/jobs/new" className="btn-primary">Post a Job</Link>}
        />
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job.id} className="card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Link to={`/jobs/${job.id}`} className="font-semibold text-slate-900 hover:text-primary-700">
                    {job.title}
                  </Link>
                  <Badge status={job.status} />
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  {job.location} · {humanize(job.jobType)} · {formatSalary(job.salary)}
                </p>
                <p className="text-xs text-slate-400 mt-1">Posted on {formatDate(job.createdAt)}</p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Link to={`/employer/applicants?jobId=${job.id}`} className="btn-outline">View Applicants</Link>
                <Link to={`/employer/jobs/${job.id}/edit`} className="btn-secondary">Edit</Link>
                <button
                  onClick={() => handleToggleStatus(job)}
                  disabled={busyId === job.id}
                  className="btn-outline"
                >
                  {job.status === 'ACTIVE' ? 'Close' : 'Reopen'}
                </button>
                <button
                  onClick={() => handleDelete(job.id)}
                  disabled={busyId === job.id}
                  className="btn-danger"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
