import { useLiveQuery } from '@electric-sql/pglite-react'
import { TodoItem } from './TodoItem'
import type { Todo } from '../db'

export function TodoList() {
  const result = useLiveQuery<Todo>(
    'SELECT * FROM todos ORDER BY created_at ASC',
  )

  const todos = result?.rows ?? []

  if (todos.length === 0) {
    return (
      <div className="px-4 py-12 text-center">
        <p className="text-sm text-gray-400">No todos yet. Add one above!</p>
      </div>
    )
  }

  return (
    <ul className="divide-y divide-gray-100">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}
