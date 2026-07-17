import axios, { AxiosHeaders } from 'axios'
import type { AxiosRequestConfig } from 'axios'
import { useAuthStore } from '../store/authStore.ts'

type RetryableAxiosRequestConfig = AxiosRequestConfig & {
  __isRetry?: boolean
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken
  const headers = AxiosHeaders.from(config.headers)

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  } else {
    headers.delete('Authorization')
  }

  config.headers = headers

  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as RetryableAxiosRequestConfig | undefined

    if (error.response?.status === 401 && originalRequest && !originalRequest.__isRetry) {
      originalRequest.__isRetry = true

      try {
        await api.post('/auth/refresh')
        return api(originalRequest)
      } catch {
        useAuthStore.getState().logout()

        if (typeof window !== 'undefined') {
          window.location.assign('/login')
        }

        return Promise.reject(error)
      }
    }

    return Promise.reject(error)
  },
)

export default api
