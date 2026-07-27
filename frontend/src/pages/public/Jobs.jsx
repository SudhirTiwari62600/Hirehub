import React, { useCallback, useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { jobsApi } from '../../api/jobsApi'
import { savedJobsApi } from '../../api/savedJobsApi'
import { useAuth } from '../../context/AuthContext'
import JobCard from '../../components/jobs/JobCard'
import JobFilters from '../../components/jobs/JobFilters'
import Spinner from '../../components/ui/Spinner'
import EmptyState from '../../components/ui/EmptyState'

const PAGE_SIZE = 9

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [jobs, setJobs] = useState([])
  const [totalPages, setTotalPages] = useState(0)
  const [totalElements, setTotalElements] = useState(0)
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '')
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const page = parseInt(searchParams.get('page') || '0', 10)
  const sortBy = searchParams.get('sortBy') || 'createdAt'
  const sortDir = searchParams.get('sortDir') || 'desc'

  const filters = {
    location: searchParams.get('location') || '',
    company: searchParams.get('company') || '',
    category: searchParams.get('category') || '',
    minSalary: searchParams.get('minSalary') || '',
    maxSalary: searchParams.get('maxSalary') || '',
    experience: searchParams.get('experience') || '',
    jobType: searchParams.get('jobType') || '',
    workMode: searchParams.get('workMode') || '',
  }

  const fetchJobs = useCallback(async () => {
    setLoading(true)
    try {
      const params = {
        keyword: searchParams.get('keyword') || undefined,
        location: filters.location || undefined,
        company: filters.company || undefined,
        category: filters.category || undefined,
        minSalary: filters.minSalary || undefined,
        maxSalary: filters.maxSalary || undefined,
        experience: filters.experience || undefined,
        jobType: filters.jobType || undefined,
        workMode: filters.workMode || undefined,
        page,
        size: PAGE_SIZE,
        sortBy,
        sortDir,
      }
      const { data } = await jobsApi.search(params)
      setJobs(data.content)
      setTotalPages(data.totalPages)
      setTotalElements(data.totalElements)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString()])

  useEffect(() => { fetchJobs() }, [fetchJobs])

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([key, value]) => {
      if (value === '' || value === null || value === undefined) next.delete(key)
      else next.set(key, value)
    })
    next.set('page', '0')
    setSearchParams(next)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    updateParams({ keyword })
  }

  const handleFilterChange = (newFilters) => updateParams(newFilters)

  const handleReset = () => setSearchParams({})

  const goToPage = (p) => {
    const next = new URLSearchParams(searchParams)
    next.set('page', String(p))
    setSearchParams(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSave = async (jobId) => {
    if (!isAuthenticated) return navigate('/login')
    await savedJobsApi.save(jobId)
    setJobs((js) => js.map((j) => (j.id === jobId ? { ...j, saved: true } : j)))
  }

  const handleUnsave = async (jobId) => {
    await savedJobsApi.remove(jobId)
    setJobs((js) => js.map((j) => (j.id === jobId ? { ...j, saved: false } : j)))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Find Your Next Job</h1>
        <p className="text-sm text-slate-500 mt-1">{totalElements} jobs available</p>
      </div>

      <form onSubmit={handleSearchSubmit} className="mb-6 flex gap-2">
        <input
          className="input"
          placeholder="Search by title, skill, or keyword..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button className="btn-primary shrink-0">Search</button>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        <JobFilters filters={filters} onChange={handleFilterChange} onReset={handleReset} />

        <div>
          <div className="flex justify-end mb-4">
            <select
              className="input w-auto"
              value={`${sortBy}:${sortDir}`}
              onChange={(e) => {
                const [sb, sd] = e.target.value.split(':')
                updateParams({ sortBy: sb, sortDir: sd })
              }}
            >
              <option value="createdAt:desc">Newest First</option>
              <option value="createdAt:asc">Oldest First</option>
              <option value="salary:desc">Salary: High to Low</option>
              <option value="salary:asc">Salary: Low to High</option>
            </select>
          </div>

          {loading ? <Spinner size="lg" /> : jobs.length === 0 ? (
            <EmptyState title="No jobs found" description="Try adjusting your filters or search keyword." />
          ) : (
            <>
              <div className="grid sm:grid-cols-2 gap-5">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} onSave={handleSave} onUnsave={handleUnsave} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  <button
                    className="btn-outline"
                    disabled={page === 0}
                    onClick={() => goToPage(page - 1)}
                  >
                    Previous
                  </button>
                  <span className="px-4 py-2.5 text-sm text-slate-600">
                    Page {page + 1} of {totalPages}
                  </span>
                  <button
                    className="btn-outline"
                    disabled={page + 1 >= totalPages}
                    onClick={() => goToPage(page + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
