import { useState, useEffect } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API_URL}/tasks`)
      if (!res.ok) throw new Error('Failed to fetch tasks')
      const data = await res.json()
      setTasks(data)
      setError(null)
    } catch (err) {
      setError('Could not connect to API. Make sure the backend is running.')
      // Set demo tasks for offline mode
      setTasks([
        { id: 1, title: 'Learn GitHub Actions', completed: false },
        { id: 2, title: 'Create first workflow', completed: false },
        { id: 3, title: 'Master CI/CD pipelines', completed: false }
      ])
    } finally {
      setLoading(false)
    }
  }

  const addTask = async (e) => {
    e.preventDefault()
    if (!newTask.trim()) return

    try {
      const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTask })
      })
      if (!res.ok) throw new Error('Failed to add task')
      const task = await res.json()
      setTasks([...tasks, task])
      setNewTask('')
    } catch (err) {
      // Offline mode - add locally
      const task = { id: Date.now(), title: newTask, completed: false }
      setTasks([...tasks, task])
      setNewTask('')
    }
  }

  const toggleTask = async (id) => {
    const task = tasks.find(t => t.id === id)
    try {
      await fetch(`${API_URL}/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed })
      })
    } catch (err) {
      // Offline mode - update locally
    }
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ))
  }

  const deleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' })
    } catch (err) {
      // Offline mode - delete locally
    }
    setTasks(tasks.filter(t => t.id !== id))
  }

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading TaskFlow...</div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="logo-icon">✓</span>
          <h1>TaskFlow</h1>
        </div>
        <p className="tagline">GitHub Actions Demo Project</p>
      </header>

      {error && (
        <div className="notice">
          <span className="notice-icon">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <main className="main">
        <form className="add-form" onSubmit={addTask}>
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="What needs to be done?"
            className="task-input"
          />
          <button type="submit" className="add-btn">
            Add Task
          </button>
        </form>

        <div className="tasks-container">
          <div className="tasks-header">
            <h2>My Tasks</h2>
            <span className="task-count">
              {tasks.filter(t => !t.completed).length} remaining
            </span>
          </div>

          {tasks.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📝</span>
              <p>No tasks yet. Add one above!</p>
            </div>
          ) : (
            <ul className="task-list">
              {tasks.map(task => (
                <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                  <button
                    className="checkbox"
                    onClick={() => toggleTask(task.id)}
                    aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
                  >
                    {task.completed ? '✓' : ''}
                  </button>
                  <span className="task-title">{task.title}</span>
                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                    aria-label="Delete task"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>Built for GitHub Actions & CI/CD Lab</p>
        <div className="workflow-badges">
          <span className="badge">8 Workflows</span>
          <span className="badge">React + Express</span>
          <span className="badge">CI/CD Ready</span>
        </div>
      </footer>
    </div>
  )
}

export default App
