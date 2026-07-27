import React, { useEffect, useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { authApi } from '../../api/authApi'
import { uploadApi } from '../../api/uploadApi'
import Spinner from '../../components/ui/Spinner'
import Alert from '../../components/ui/Alert'

const LINKS = [
  { to: '/candidate/dashboard', label: 'Overview' },
  { to: '/candidate/profile', label: 'My Profile', end: true },
  { to: '/candidate/applied-jobs', label: 'Applied Jobs' },
  { to: '/candidate/saved-jobs', label: 'Saved Jobs' },
]

export default function CandidateProfile() {
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', profileImage: '', resumeUrl: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingResume, setUploadingResume] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    authApi.getProfile().then(({ data }) => {
      setProfile(data)
      setForm({ name: data.name, phone: data.phone || '', profileImage: data.profileImage || '', resumeUrl: data.resumeUrl || '' })
    }).finally(() => setLoading(false))
  }, [])

  const update = (key, value) => setForm({ ...form, [key]: value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)
    try {
      const { data } = await authApi.updateProfile(form)
      setProfile(data)
      setSuccess('Profile updated successfully!')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploadingResume(true)
    setError('')
    try {
      const { data } = await uploadApi.resume(file)
      update('resumeUrl', data.url)
      setSuccess('Resume uploaded. Click "Save Changes" to confirm.')
    } catch (err) {
      setError('Failed to upload resume')
    } finally {
      setUploadingResume(false)
    }
  }

  if (loading) return <DashboardLayout title="My Profile" links={LINKS}><Spinner size="lg" /></DashboardLayout>

  return (
    <DashboardLayout title="My Profile" links={LINKS}>
      <div className="card p-8 max-w-2xl">
        {error && <div className="mb-4"><Alert message={error} /></div>}
        {success && <div className="mb-4"><Alert type="success" message={success} /></div>}

        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
          <div className="w-16 h-16 rounded-full bg-primary-50 text-primary-700 flex items-center justify-center font-bold text-xl overflow-hidden">
            {form.profileImage ? <img src={form.profileImage} alt="Profile" className="w-full h-full object-cover" /> : profile.name?.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-slate-900">{profile.email}</p>
            <p className="text-sm text-slate-500">Profile completion: {profile.profileCompletion}%</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Full Name</label>
            <input className="input" value={form.name} onChange={(e) => update('name', e.target.value)} />
          </div>
          <div>
            <label className="label">Phone</label>
            <input className="input" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
          </div>
          <div>
            <label className="label">Profile Image URL</label>
            <input className="input" placeholder="https://..." value={form.profileImage} onChange={(e) => update('profileImage', e.target.value)} />
          </div>
          <div>
            <label className="label">Resume</label>
            {form.resumeUrl && (
              <a href={form.resumeUrl} target="_blank" rel="noreferrer" className="text-sm text-primary-700 underline block mb-2">
                View current resume
              </a>
            )}
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} className="text-sm" />
            {uploadingResume && <p className="text-xs text-slate-500 mt-1">Uploading...</p>}
          </div>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </DashboardLayout>
  )
}
