import React, { useState } from 'react'
import Alert from '../../components/ui/Alert'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Contact Us</h1>
      <p className="text-slate-500 mb-8">Have a question or feedback? We'd love to hear from you.</p>

      {submitted && <div className="mb-6"><Alert type="success" message="Thanks! We'll get back to you soon." /></div>}

      <form onSubmit={handleSubmit} className="card p-8 space-y-4">
        <div>
          <label className="label">Name</label>
          <input required className="input" />
        </div>
        <div>
          <label className="label">Email</label>
          <input type="email" required className="input" />
        </div>
        <div>
          <label className="label">Message</label>
          <textarea required rows={5} className="input" />
        </div>
        <button className="btn-primary">Send Message</button>
      </form>
    </div>
  )
}
