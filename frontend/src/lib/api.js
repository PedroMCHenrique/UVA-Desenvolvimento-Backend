import axios from 'axios'
import { auth } from '../store/auth'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
})

api.interceptors.request.use(config => {
  const token = auth.token.value
  if (token) {
    config.headers.Authorization = token
  }
  return config
})

export default api
