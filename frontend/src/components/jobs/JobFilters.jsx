import React from 'react'

const JOB_TYPES = ['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP']
const WORK_MODES = ['REMOTE', 'HYBRID', 'ONSITE']
const EXPERIENCE_LEVELS = ['FRESHER', 'JUNIOR', 'MID', 'SENIOR', 'LEAD']

export default function JobFilters({ filters, onChange, onReset }) {
  const set = (key, value) => onChange({ ...filters, [key]: value })

  return (
    <div className="card p-5 space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-800">Filters</h3>
        <button onClick={onReset} className="text-xs font-medium text-primary-700 hover:underline">
          Clear all
        </button>
      </div>

      <div>
        <label className="label">Location</label>
        <input
          className="input"
          placeholder="e.g. Hyderabad"
          value={filters.location || ''}
          onChange={(e) => set('location', e.target.value)}
        />
      </div>

      <div>
        <label className="label">Company</label>
        <input
          className="input"
          placeholder="e.g. Acme Corp"
          value={filters.company || ''}
          onChange={(e) => set('company', e.target.value)}
        />
      </div>

      <div>
        <label className="label">Category</label>
        <input
          className="input"
          placeholder="e.g. Engineering"
          value={filters.category || ''}
          onChange={(e) => set('category', e.target.value)}
        />
      </div>

      <div>
        <label className="label">Salary Range (₹/yr)</label>
        <div className="flex gap-2">
          <input
            type="number"
            className="input"
            placeholder="Min"
            value={filters.minSalary || ''}
            onChange={(e) => set('minSalary', e.target.value)}
          />
          <input
            type="number"
            className="input"
            placeholder="Max"
            value={filters.maxSalary || ''}
            onChange={(e) => set('maxSalary', e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="label">Experience</label>
        <select className="input" value={filters.experience || ''} onChange={(e) => set('experience', e.target.value)}>
          <option value="">Any</option>
          {EXPERIENCE_LEVELS.map((exp) => (
            <option key={exp} value={exp}>{exp.charAt(0) + exp.slice(1).toLowerCase()}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="label">Job Type</label>
        <div className="space-y-1.5">
          {JOB_TYPES.map((type) => (
            <label key={type} className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="radio"
                name="jobType"
                checked={filters.jobType === type}
                onChange={() => set('jobType', filters.jobType === type ? '' : type)}
              />
              {type.replace('_', ' ')}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="label">Work Mode</label>
        <div className="space-y-1.5">
          {WORK_MODES.map((mode) => (
            <label key={mode} className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="radio"
                name="workMode"
                checked={filters.workMode === mode}
                onChange={() => set('workMode', filters.workMode === mode ? '' : mode)}
              />
              {mode.charAt(0) + mode.slice(1).toLowerCase()}
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
