import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createTask, getTasks } from '../api/tasksApi.ts'
import { logout } from '../api/authApi.ts'
import type { Task } from '../types/index.ts'

export const TasksPage = () => {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  const loadTasks = async () => {
    try {
      const data = await getTasks()
      setTasks(data)
    } catch {
      setError('Unable to load tasks')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadTasks()
  }, [])

  const handleCreateTask = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    if (!title) {
      setError('Title is required')
      return
    }

    try {
      await createTask({
        title,
        description,
        category_id: categoryId ? Number(categoryId) : null,
        due_date: dueDate || null,
      })
      setTitle('')
      setDescription('')
      setCategoryId('')
      setDueDate('')
      void loadTasks()
    } catch {
      setError('Unable to create task')
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
    } finally {
      navigate('/login')
    }
  }

  return (
    <div className="page-shell">
      <div className="page-header">
        <h1>Tasks</h1>
        <button type="button" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <form onSubmit={handleCreateTask} className="task-form">
        <h2>Create task</h2>
        <label>
          Title
          <input value={title} onChange={(event) => setTitle(event.target.value)} required />
        </label>
        <label>
          Description
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} />
        </label>
        <label>
          Category ID
          <input
            type="number"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
          />
        </label>
        <label>
          Due date
          <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
        </label>
        {error ? <p className="error">{error}</p> : null}
        <button type="submit">Create</button>
      </form>

      <section>
        <h2>Task list</h2>
        {isLoading ? <p>Loading...</p> : null}
        {!isLoading && tasks.length === 0 ? <p>No tasks yet.</p> : null}
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id ?? `${task.title}-${task.due_date}`}>
              <strong>{task.title}</strong>
              {task.description ? <p>{task.description}</p> : null}
              {task.due_date ? <p>Due: {task.due_date}</p> : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
