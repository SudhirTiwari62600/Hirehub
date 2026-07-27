import api from './axiosClient'

export const savedJobsApi = {
  save: (jobId) => api.post('/saved', null, { params: { jobId } }),
  getAll: () => api.get('/saved'),
  remove: (jobId) => api.delete(`/saved/${jobId}`),
}
