import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || ''

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('vet_access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('vet_access_token', token)
  } else {
    localStorage.removeItem('vet_access_token')
  }
}

export const getAuthToken = () => localStorage.getItem('vet_access_token')
export const getAuthUser = () => {
  try {
    return JSON.parse(localStorage.getItem('vet_user') || 'null')
  } catch {
    return null
  }
}
export const setAuthUser = (user) => {
  if (user) localStorage.setItem('vet_user', JSON.stringify(user))
  else localStorage.removeItem('vet_user')
}

export const clearAuth = () => {
  setAuthToken(null)
  setAuthUser(null)
}

export default api