import { useAuthStore } from '../store/authStore.ts'
import type { User } from '../types/index.ts'
import api from './axiosInstance.ts'

interface RegisterResponse {
  message: string
  user: User
}

interface LoginResponse {
  accessToken: string
  user?: User
}

export const register = async (email: string, password: string) => {
  const response = await api.post<RegisterResponse>('/auth/register', {
    email,
    password,
  })

  return response.data
}

export const login = async (email: string, password: string) => {
  const response = await api.post<LoginResponse>('/auth/login', {
    email,
    password,
  })

  const { accessToken, user } = response.data
  useAuthStore.getState().setAuth(user ?? { email }, accessToken)

  return response.data
}

export const logout = async () => {
  try {
    await api.post('/auth/logout')
  } finally {
    useAuthStore.getState().logout()
  }
}
