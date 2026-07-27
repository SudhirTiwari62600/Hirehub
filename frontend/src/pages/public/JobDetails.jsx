import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { jobsApi } from '../../api/jobsApi'
import { savedJobsApi } from '../../api/savedJobsApi'
import { applicationsApi } from '../../api/applicationsApi'
import { useAuth } from '../../context/AuthContext'
import { formatSalary, humanize, formatDate } from '../../utils/formatters'
import Spinner from '../../components/ui/Spinner'
import Alert from '../../components/ui/Alert'

export default function JobDetails() {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(false)
  const [coverLetter, setCoverLetter] = useState('')
  const [showApplyForm, setShowApplyForm] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const { isAuthenticated, isCandidate } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const { data } = await jobsApi.getById(id)
        setJob(data)
      } catch (err) {
        setError('Job not found or has been removed.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const handleSaveToggle = async () => {
    if (!isAuthenticated) return navigate('/login')
    if (job.saved) {
      await savedJobsApi.remove(job.id)
      setJob({ ...job, saved: false })
    } else {
      await savedJobsApi.save(job.id)
      setJob({ ...job, saved: true })
    }
  }

  const handleApply = async (e) => {
    e.preventDefault()
    setError('')
    setApplying(true)
    try {
      await applicationsApi.apply(job.id, { coverLetter })
      setSuccess('Application submitted successfully!')
      setShowApplyForm(false)
      setJob({ ...job, applied: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application')
    } finally {
      setApplying(false)
    }
  }

  if (loading) return <Spinner size="lg" />
  if (!job) return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <Alert message={error || 'Job not found'} />
      <Link to="/jobs" className="btn-primary mt-6 inline-flex">Browse other jobs</Link>
    </div>
  )

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="card p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center font-bold text-2xl overflow-hidden shrink-0">
              {job.companyLogo ? <img src={job.companyLogo} alt={job.companyName} className="w-full h-full object-cover" /> : job.companyName?.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{job.title}</h1>
              <p className="text-slate-500">{job.companyName} · {job.location}</p>
            </div>
          </div>

          <div className="flex gap-2 shrink-0">
            <button onClick={handleSaveToggle} className="btn-outline">
              {job.saved ? '★ Saved' : '☆ Save'}
            </button>
            {isCandidate && !job.applied && (
              <button onClick={() => setShowApplyForm(true)} className="btn-primary">Apply Now</button>
            )}
            {job.applied && <span className="badge bg-green-100 text-green-700 self-center">Applied</span>}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-6">
          <span className="badge bg-slate-100 text-slate-600">{humanize(job.jobType)}</span>
          <span className="badge bg-slate-100 text-slate-600">{humanize(job.workMode)}</span>
          {job.experience && <span className="badge bg-slate-100 text-slate-600">{humanize(job.experience)}</span>}
          {job.category && <span className="badge bg-slate-100 text-slate-600">{job.category}</span>}
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mt-6 py-6 border-y border-slate-100">
          <div>
            <p className="text-xs text-slate-400">Salary</p>
            <p className="font-semibold text-primary-700">{formatSalary(job.salary)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Posted On</p>
            <p className="font-semibold text-slate-700">{formatDate(job.createdAt)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Location</p>
            <p className="font-semibold text-slate-700">{job.location}</p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold text-slate-800 mb-2">Job Description</h3>
          <p className="text-sm text-slate-600 whitespace-pre-line">{job.description}</p>
        </div>

        {job.skills && (
          <div className="mt-6">
            <h3 className="font-semibold text-slate-800 mb-2">Skills Required</h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.split(',').map((skill) => (
                <span key={skill} className="badge bg-primary-50 text-primary-700">{skill.trim()}</span>
              ))}
            </div>
          </div>
        )}

        {success && <div className="mt-6"><Alert type="success" message={success} /></div>}
        {error && !job && <div className="mt-6"><Alert message={error} /></div>}

        {!isAuthenticated && (
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500 mb-3">Sign in as a candidate to apply for this role.</p>
            <Link to="/login" className="btn-primary">Login to Apply</Link>
          </div>
        )}

        {showApplyForm && (
          <form onSubmit={handleApply} className="mt-8 pt-6 border-t border-slate-100 space-y-4">
            <h3 className="font-semibold text-slate-800">Submit Your Application</h3>
            {error && <Alert message={error} />}
            <div>
              <label className="label">Cover Letter (optional)</label>
              <textarea
                className="input"
                rows={5}
                placeholder="Tell the employer why you're a great fit..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
              />
            </div>
            <p className="text-xs text-slate-500">
              Your saved resume will be used for this application. Update it anytime from your profile.
            </p>
            <div className="flex gap-3">
              <button type="submit" disabled={applying} className="btn-primary">
                {applying ? 'Submitting...' : 'Submit Application'}
              </button>
              <button type="button" onClick={() => setShowApplyForm(false)} className="btn-outline">Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
