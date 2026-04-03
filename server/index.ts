import express from 'express'
import cors from 'cors'
import pg from 'pg'
import { randomUUID } from 'crypto'

const app = express()
const PORT = process.env.PORT ?? 3001

const pool = new pg.Pool({
  connectionString:
    process.env.DATABASE_URL ??
    'postgresql://postgres:password@localhost:5432/electric_poc',
})

app.use(cors())
app.use(express.json())

// GET /api/todos — list all todos (direct from Postgres, for debugging)
app.get('/api/todos', async (_req, res) => {
  const result = await pool.query(
    'SELECT * FROM todos ORDER BY created_at ASC',
  )
  res.json(result.rows)
})

// POST /api/todos — create a new todo
app.post('/api/todos', async (req, res) => {
  const { title } = req.body as { title: string }
  if (!title || typeof title !== 'string' || title.trim() === '') {
    res.status(400).json({ error: 'title is required' })
    return
  }
  const id = randomUUID()
  const result = await pool.query(
    'INSERT INTO todos (id, title) VALUES ($1, $2) RETURNING *',
    [id, title.trim()],
  )
  res.status(201).json(result.rows[0])
})

// PATCH /api/todos/:id/toggle — toggle completed
app.patch('/api/todos/:id/toggle', async (req, res) => {
  const { id } = req.params
  const result = await pool.query(
    'UPDATE todos SET completed = NOT completed WHERE id = $1 RETURNING *',
    [id],
  )
  if (result.rowCount === 0) {
    res.status(404).json({ error: 'todo not found' })
    return
  }
  res.json(result.rows[0])
})

// DELETE /api/todos/:id — delete a todo
app.delete('/api/todos/:id', async (req, res) => {
  const { id } = req.params
  const result = await pool.query(
    'DELETE FROM todos WHERE id = $1 RETURNING *',
    [id],
  )
  if (result.rowCount === 0) {
    res.status(404).json({ error: 'todo not found' })
    return
  }
  res.json({ deleted: true })
})

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`)
})
