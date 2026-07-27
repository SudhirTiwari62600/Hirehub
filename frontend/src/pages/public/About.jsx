import React from 'react'

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-4">About HireHub</h1>
      <p className="text-slate-600 leading-relaxed">
        HireHub is a smart job portal built to connect candidates with the right opportunities
        and help employers find great talent, faster. Our platform combines powerful search and
        filtering, a streamlined application process, and dashboards that give both candidates
        and employers real visibility into their hiring pipeline.
      </p>
      <p className="text-slate-600 leading-relaxed mt-4">
        Whether you're taking the next step in your career or building your team, HireHub is
        designed to make the process simple, transparent, and fast.
      </p>
      <div className="grid sm:grid-cols-3 gap-6 mt-10">
        {[
          { label: 'Jobs Posted', value: '10,000+' },
          { label: 'Companies', value: '500+' },
          { label: 'Candidates', value: '50,000+' },
        ].map((stat) => (
          <div key={stat.label} className="card p-6 text-center">
            <p className="text-2xl font-bold text-primary-700">{stat.value}</p>
            <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
