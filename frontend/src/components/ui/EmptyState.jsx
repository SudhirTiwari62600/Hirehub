import React from 'react'

export default function EmptyState({ title, description, action }) {
  return (
    <div className="card p-10 text-center">
      <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
      {description && <p className="text-sm text-slate-500 mt-1.5">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
