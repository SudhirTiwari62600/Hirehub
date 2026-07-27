import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { savedJobsApi } from '../../api/savedJobsApi'
import JobCard from '../../components/jobs/JobCard'
import Spinner from '../../components/ui/Spinner'
import EmptyState from '../../components/ui/EmptyState'

const LINKS = [
  { to: '/candidate/dashboard', label: 'Overview' },
  { to: '/candidate/profile', label: 'My Profile' },
  { to: '/candidate/applied-jobs', label: 'Applied Jobs' },
  { to: '/candidate/saved-jobs', label: 'Saved Jobs', end: true },
]

export default function SavedJobs() {
  const [saved, setSaved] = useState([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    savedJobsApi.getAll().then(({ data }) => setSaved(data)).finally(() => setLoading(false))
  }

  useEffect(load, [])

  const handleUnsave = async (jobId) => {
    await savedJobsApi.remove(jobId)
    setSaved((items) => items.filter((s) => s.job.id !== jobId))
  }

  return (
    <DashboardLayout title="Saved Jobs" links={LINKS}>
      {loading ? <Spinner size="lg" /> : saved.length === 0 ? (
        <EmptyState
          title="No saved jobs"
          description="Bookmark jobs you're interested in to review them later."
          action={<Link to="/jobs" className="btn-primary">Browse Jobs</Link>}
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-5">
          {saved.map((s) => (
            <JobCard key={s.id} job={{ ...s.job, saved: true }} onUnsave={handleUnsave} />
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
