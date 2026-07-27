import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { applicationsApi } from '../../api/applicationsApi'
import Spinner from '../../components/ui/Spinner'
import Badge from '../../components/ui/Badge'
import EmptyState from '../../components/ui/EmptyState'
import { formatDate } from '../../utils/formatters'

const LINKS = [
  { to: '/employer/dashboard', label: 'Overview' },
  { to: '/employer/jobs', label: 'My Jobs' },
  { to: '/employer/jobs/new', label: 'Create Job' },
  { to: '/employer/applicants', label: 'Applicants', end: true },
  { to: '/employer/company', label: 'Company Profile' },
]

const STATUS_OPTIONS = ['APPLIED', 'SHORTLISTED', 'INTERVIEW', 'REJECTED', 'HIRED']

export default function Applicants() {
  const [searchParams] = useSearchParams()
  const jobId = searchParams.get('jobId')
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)

  const load = () => {
    setLoading(true)
    applicationsApi.getAll(jobId).then(({ data }) => setApplications(data)).finally(() => setLoading(false))
  }

  useEffect(load, [jobId])

  const handleStatusChange = async (id, status) => {
    setBusyId(id)
    try {
      const { data } = await applicationsApi.updateStatus(id, status)
      setApplications((apps) => apps.map((a) => (a.id === id ? data : a)))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <DashboardLayout title={jobId ? 'Applicants for this Job' : 'All Applicants'} links={LINKS}>
      {loading ? <Spinner size="lg" /> : applications.length === 0 ? (
        <EmptyState title="No applicants yet" description="Applications for your job postings will appear here." />
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app.id} className="card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold text-slate-900">{app.candidateName}</p>
                <p className="text-sm text-slate-500">{app.candidateEmail}</p>
                <p className="text-sm text-slate-600 mt-1">Applied for: <span className="font-medium">{app.jobTitle}</span></p>
                <p className="text-xs text-slate-400 mt-1">{formatDate(app.appliedAt)}</p>
                {app.coverLetter && (
                  <p className="text-sm text-slate-500 mt-2 italic line-clamp-2">"{app.coverLetter}"</p>
                )}
                {app.resumeUrl && (
                  <a href={app.resumeUrl} target="_blank" rel="noreferrer" className="text-sm text-primary-700 underline mt-2 inline-block">
                    View Resume
                  </a>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Badge status={app.status} />
                <select
                  className="input w-auto"
                  value={app.status}
                  disabled={busyId === app.id}
                  onChange={(e) => handleStatusChange(app.id, e.target.value)}
                >
                  {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
