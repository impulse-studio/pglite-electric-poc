import type { Todo } from '../db'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

type Props = {
  todo: Todo
}

export function TodoItem({ todo }: Props) {
  async function toggleTodo() {
    await fetch(`${API_URL}/api/todos/${todo.id}/toggle`, {
      method: 'PATCH',
    })
  }

  async function deleteTodo() {
    await fetch(`${API_URL}/api/todos/${todo.id}`, {
      method: 'DELETE',
    })
  }

  return (
    <li className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={toggleTodo}
        className="h-4 w-4 rounded border-gray-300 text-blue-600 cursor-pointer"
      />
      <span
        className={`flex-1 text-sm ${
          todo.completed ? 'line-through text-gray-400' : 'text-gray-700'
        }`}
      >
        {todo.title}
      </span>
      <button
        onClick={deleteTodo}
        className="text-gray-300 hover:text-red-500 transition-colors text-xs px-1"
        aria-label="Delete todo"
      >
        ✕
      </button>
    </li>
  )
}
