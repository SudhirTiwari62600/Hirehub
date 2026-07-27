import api from './axiosClient'

export const applicationsApi = {
  apply: (jobId, data) => api.post(`/jobs/${jobId}/apply`, data),
  getAll: (jobId) => api.get('/applications', { params: jobId ? { jobId } : {} }),
  updateStatus: (id, status) => api.patch(`/applications/${id}`, { status }),
  withdraw: (id) => api.delete(`/applications/${id}`),
}
