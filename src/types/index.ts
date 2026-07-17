export interface User {
  id?: number
  email: string
  name?: string
}

export interface Task {
  id?: number
  title: string
  description?: string
  category_id?: number | null
  due_date?: string | null
  created_at?: string
  updated_at?: string
}
