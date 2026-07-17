import type { Task } from '../types/index.ts'
import api from './axiosInstance.ts'

export const getTasks = async () => {
  const response = await api.get<Task[]>('/tasks')
  return response.data
}

export const createTask = async (payload: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
  const response = await api.post<Task>('/tasks', payload)
  return response.data
}
