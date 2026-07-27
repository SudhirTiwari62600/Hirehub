export function formatSalary(salary) {
  if (salary === null || salary === undefined) return 'Not disclosed'
  if (salary >= 100000) return `₹${(salary / 100000).toFixed(1)}L`
  return `₹${salary.toLocaleString('en-IN')}`
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function timeAgo(dateStr) {
  if (!dateStr) return ''
  const seconds = Math.floor((new Date() - new Date(dateStr)) / 1000)
  const intervals = [
    { label: 'year', secs: 31536000 },
    { label: 'month', secs: 2592000 },
    { label: 'day', secs: 86400 },
    { label: 'hour', secs: 3600 },
    { label: 'minute', secs: 60 },
  ]
  for (const i of intervals) {
    const count = Math.floor(seconds / i.secs)
    if (count >= 1) return `${count} ${i.label}${count > 1 ? 's' : ''} ago`
  }
  return 'Just now'
}

export const labelMap = {
  FULL_TIME: 'Full Time',
  PART_TIME: 'Part Time',
  CONTRACT: 'Contract',
  INTERNSHIP: 'Internship',
  REMOTE: 'Remote',
  HYBRID: 'Hybrid',
  ONSITE: 'On-site',
  FRESHER: 'Fresher',
  JUNIOR: 'Junior (1-3 yrs)',
  MID: 'Mid (3-6 yrs)',
  SENIOR: 'Senior (6-10 yrs)',
  LEAD: 'Lead (10+ yrs)',
  APPLIED: 'Applied',
  SHORTLISTED: 'Shortlisted',
  INTERVIEW: 'Interview',
  REJECTED: 'Rejected',
  HIRED: 'Hired',
  ACTIVE: 'Active',
  CLOSED: 'Closed',
}

export function humanize(value) {
  return labelMap[value] || value
}

export function statusColor(status) {
  const map = {
    APPLIED: 'bg-blue-100 text-blue-700',
    SHORTLISTED: 'bg-amber-100 text-amber-700',
    INTERVIEW: 'bg-purple-100 text-purple-700',
    REJECTED: 'bg-red-100 text-red-700',
    HIRED: 'bg-green-100 text-green-700',
    ACTIVE: 'bg-green-100 text-green-700',
    CLOSED: 'bg-slate-200 text-slate-600',
  }
  return map[status] || 'bg-slate-100 text-slate-600'
}
