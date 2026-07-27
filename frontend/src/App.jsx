import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ProtectedRoute from './components/layout/ProtectedRoute'

import Home from './pages/public/Home'
import Jobs from './pages/public/Jobs'
import JobDetails from './pages/public/JobDetails'
import Companies from './pages/public/Companies'
import About from './pages/public/About'
import Contact from './pages/public/Contact'
import Login from './pages/public/Login'
import Register from './pages/public/Register'
import NotFound from './pages/public/NotFound'

import CandidateDashboard from './pages/candidate/CandidateDashboard'
import CandidateProfile from './pages/candidate/CandidateProfile'
import AppliedJobs from './pages/candidate/AppliedJobs'
import SavedJobs from './pages/candidate/SavedJobs'

import EmployerDashboard from './pages/employer/EmployerDashboard'
import MyJobs from './pages/employer/MyJobs'
import CreateEditJob from './pages/employer/CreateEditJob'
import Applicants from './pages/employer/Applicants'
import CompanyProfile from './pages/employer/CompanyProfile'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Candidate routes */}
          <Route path="/candidate/dashboard" element={
            <ProtectedRoute allowedRoles={['CANDIDATE']}><CandidateDashboard /></ProtectedRoute>
          } />
          <Route path="/candidate/profile" element={
            <ProtectedRoute allowedRoles={['CANDIDATE']}><CandidateProfile /></ProtectedRoute>
          } />
          <Route path="/candidate/applied-jobs" element={
            <ProtectedRoute allowedRoles={['CANDIDATE']}><AppliedJobs /></ProtectedRoute>
          } />
          <Route path="/candidate/saved-jobs" element={
            <ProtectedRoute allowedRoles={['CANDIDATE']}><SavedJobs /></ProtectedRoute>
          } />

          {/* Employer routes */}
          <Route path="/employer/dashboard" element={
            <ProtectedRoute allowedRoles={['EMPLOYER']}><EmployerDashboard /></ProtectedRoute>
          } />
          <Route path="/employer/jobs" element={
            <ProtectedRoute allowedRoles={['EMPLOYER']}><MyJobs /></ProtectedRoute>
          } />
          <Route path="/employer/jobs/new" element={
            <ProtectedRoute allowedRoles={['EMPLOYER']}><CreateEditJob /></ProtectedRoute>
          } />
          <Route path="/employer/jobs/:id/edit" element={
            <ProtectedRoute allowedRoles={['EMPLOYER']}><CreateEditJob /></ProtectedRoute>
          } />
          <Route path="/employer/applicants" element={
            <ProtectedRoute allowedRoles={['EMPLOYER']}><Applicants /></ProtectedRoute>
          } />
          <Route path="/employer/company" element={
            <ProtectedRoute allowedRoles={['EMPLOYER']}><CompanyProfile /></ProtectedRoute>
          } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
