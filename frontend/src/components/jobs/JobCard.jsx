import React from 'react'
import { Link } from 'react-router-dom'
import { formatSalary, humanize, timeAgo } from '../../utils/formatters'

export default function JobCard({ job, onSave, onUnsave }) {
  return (
    <div className="card p-5 hover:shadow-md transition-shadow flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center font-bold text-lg shrink-0 overflow-hidden">
            {job.companyLogo ? (
              <img src={job.companyLogo} alt={job.companyName} className="w-full h-full object-cover" />
            ) : (
              job.companyName?.charAt(0) || 'C'
            )}
          </div>
          <div className="min-w-0">
            <Link to={`/jobs/${job.id}`} className="font-semibold text-slate-900 hover:text-primary-700 line-clamp-1">
              {job.title}
            </Link>
            <p className="text-sm text-slate-500 truncate">{job.companyName}</p>
          </div>
        </div>
        <button
          onClick={() => (job.saved ? onUnsave?.(job.id) : onSave?.(job.id))}
          title={job.saved ? 'Remove from saved' : 'Save job'}
          className="shrink-0 p-1.5 rounded-full hover:bg-slate-100"
        >
          <svg
            className={`w-5 h-5 ${job.saved ? 'fill-primary-600 text-primary-600' : 'fill-none text-slate-400'}`}
            viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
          </svg>
        </button>
      </div>

      <div className="flex flex-wrap gap-2 text-xs">
        <span className="badge bg-slate-100 text-slate-600">{job.location}</span>
        <span className="badge bg-slate-100 text-slate-600">{humanize(job.jobType)}</span>
        <span className="badge bg-slate-100 text-slate-600">{humanize(job.workMode)}</span>
        {job.experience && <span className="badge bg-slate-100 text-slate-600">{humanize(job.experience)}</span>}
      </div>

      <p className="text-sm text-slate-600 line-clamp-2">{job.description}</p>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        <span className="text-sm font-semibold text-primary-700">{formatSalary(job.salary)}</span>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400">{timeAgo(job.createdAt)}</span>
          <Link to={`/jobs/${job.id}`} className="text-sm font-semibold text-primary-700 hover:underline">
            View
          </Link>
        </div>
      </div>
    </div>
  )
}
