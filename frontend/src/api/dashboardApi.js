import api from './axiosClient'

export const dashboardApi = {
  candidate: () => api.get('/dashboard/candidate'),
  employer: () => api.get('/dashboard/employer'),
}
