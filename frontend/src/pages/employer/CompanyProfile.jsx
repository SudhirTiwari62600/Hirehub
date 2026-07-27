import React, { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { companiesApi } from '../../api/companiesApi'
import { uploadApi } from '../../api/uploadApi'
import Spinner from '../../components/ui/Spinner'
import Alert from '../../components/ui/Alert'

const LINKS = [
  { to: '/employer/dashboard', label: 'Overview' },
  { to: '/employer/jobs', label: 'My Jobs' },
  { to: '/employer/jobs/new', label: 'Create Job' },
  { to: '/employer/applicants', label: 'Applicants' },
  { to: '/employer/company', label: 'Company Profile', end: true },
]

export default function CompanyProfile() {
  const [company, setCompany] = useState(null)
  const [form, setForm] = useState({ name: '', logo: '', website: '', description: '', location: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    companiesApi.getMyCompany()
      .then(({ data }) => {
        setCompany(data)
        setForm({ name: data.name, logo: data.logo || '', website: data.website || '', description: data.description || '', location: data.location || '' })
      })
      .catch(() => setCompany(null))
      .finally(() => setLoading(false))
  }, [])

  const update = (key, value) => setForm({ ...form, [key]: value })

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    try {
      const { data } = await uploadApi.image(file)
      update('logo', data.url)
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)
    try {
      if (company) {
        const { data } = await companiesApi.update(company.id, form)
        setCompany(data)
      } else {
        const { data } = await companiesApi.create(form)
        setCompany(data)
      }
      setSuccess('Company profile saved successfully!')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save company profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <DashboardLayout title="Company Profile" links={LINKS}><Spinner size="lg" /></DashboardLayout>

  return (
    <DashboardLayout title="Company Profile" links={LINKS}>
      <div className="card p-8 max-w-2xl">
        {!company && (
          <div className="mb-4"><Alert type="info" message="Create your company profile to start posting jobs." /></div>
        )}
        {error && <div className="mb-4"><Alert message={error} /></div>}
        {success && <div className="mb-4"><Alert type="success" message={success} /></div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center font-bold text-xl overflow-hidden">
              {form.logo ? <img src={form.logo} alt="Logo" className="w-full h-full object-cover" /> : form.name?.charAt(0) || 'C'}
            </div>
            <div>
              <label className="label mb-1">Company Logo</label>
              <input type="file" accept="image/*" onChange={handleLogoUpload} className="text-sm" />
              {uploading && <p className="text-xs text-slate-500 mt-1">Uploading...</p>}
            </div>
          </div>
          <div>
            <label className="label">Company Name</label>
            <input required className="input" value={form.name} onChange={(e) => update('name', e.target.value)} />
          </div>
          <div>
            <label className="label">Website</label>
            <input className="input" placeholder="https://..." value={form.website} onChange={(e) => update('website', e.target.value)} />
          </div>
          <div>
            <label className="label">Location</label>
            <input className="input" value={form.location} onChange={(e) => update('location', e.target.value)} />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea rows={5} className="input" value={form.description} onChange={(e) => update('description', e.target.value)} />
          </div>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : company ? 'Update Company' : 'Create Company'}
          </button>
        </form>
      </div>
    </DashboardLayout>
  )
}
