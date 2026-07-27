import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { jobsApi } from '../../api/jobsApi'
import Spinner from '../../components/ui/Spinner'
import Alert from '../../components/ui/Alert'

const LINKS = [
  { to: '/employer/dashboard', label: 'Overview' },
  { to: '/employer/jobs', label: 'My Jobs' },
  { to: '/employer/jobs/new', label: 'Create Job' },
  { to: '/employer/applicants', label: 'Applicants' },
  { to: '/employer/company', label: 'Company Profile' },
]

const EXPERIENCE_LEVELS = ['FRESHER', 'JUNIOR', 'MID', 'SENIOR', 'LEAD']
const JOB_TYPES = ['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP']
const WORK_MODES = ['REMOTE', 'HYBRID', 'ONSITE']

const emptyForm = {
  title: '', description: '', salary: '', experience: 'MID', location: '',
  jobType: 'FULL_TIME', workMode: 'ONSITE', category: '', skills: '',
}

export default function CreateEditJob() {
  const { id } = useParams()
  const isEdit = !!id
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (isEdit) {
      jobsApi.getById(id).then(({ data }) => {
        setForm({
          title: data.title, description: data.description, salary: data.salary || '',
          experience: data.experience, location: data.location, jobType: data.jobType,
          workMode: data.workMode, category: data.category || '', skills: data.skills || '',
        })
      }).finally(() => setLoading(false))
    }
  }, [id, isEdit])

  const update = (key, value) => setForm({ ...form, [key]: value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    const payload = { ...form, salary: form.salary ? Number(form.salary) : null }
    try {
      if (isEdit) {
        await jobsApi.update(id, payload)
      } else {
        await jobsApi.create(payload)
      }
      navigate('/employer/jobs')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save job. Make sure your company profile is set up.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <DashboardLayout title="Edit Job" links={LINKS}><Spinner size="lg" /></DashboardLayout>

  return (
    <DashboardLayout title={isEdit ? 'Edit Job' : 'Post a New Job'} links={LINKS}>
      <div className="card p-8 max-w-2xl">
        {error && <div className="mb-4"><Alert message={error} /></div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Job Title</label>
            <input required className="input" value={form.title} onChange={(e) => update('title', e.target.value)} />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea required rows={6} className="input" value={form.description} onChange={(e) => update('description', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Location</label>
              <input required className="input" value={form.location} onChange={(e) => update('location', e.target.value)} />
            </div>
            <div>
              <label className="label">Salary (₹/year, optional)</label>
              <input type="number" className="input" value={form.salary} onChange={(e) => update('salary', e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="label">Experience</label>
              <select className="input" value={form.experience} onChange={(e) => update('experience', e.target.value)}>
                {EXPERIENCE_LEVELS.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Job Type</label>
              <select className="input" value={form.jobType} onChange={(e) => update('jobType', e.target.value)}>
                {JOB_TYPES.map((x) => <option key={x} value={x}>{x.replace('_', ' ')}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Work Mode</label>
              <select className="input" value={form.workMode} onChange={(e) => update('workMode', e.target.value)}>
                {WORK_MODES.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Category</label>
            <input className="input" placeholder="e.g. Engineering" value={form.category} onChange={(e) => update('category', e.target.value)} />
          </div>
          <div>
            <label className="label">Skills (comma-separated)</label>
            <input className="input" placeholder="React, Java, SQL" value={form.skills} onChange={(e) => update('skills', e.target.value)} />
          </div>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : isEdit ? 'Update Job' : 'Publish Job'}
          </button>
        </form>
      </div>
    </DashboardLayout>
  )
}
