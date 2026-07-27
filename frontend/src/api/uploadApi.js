import api from './axiosClient'

export const uploadApi = {
  resume: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/uploads/resume', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
  image: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/uploads/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}
