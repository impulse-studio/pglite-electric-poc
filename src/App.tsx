import { TodoList } from './components/TodoList'
import { AddTodo } from './components/AddTodo'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-lg px-4">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            PGLite + ElectricSQL POC
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Local-first todo app — real-time sync across tabs
          </p>
          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
              PGLite (WASM)
            </span>
            <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
              ElectricSQL sync
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-white shadow-sm ring-1 ring-gray-200">
          <div className="p-4 border-b border-gray-100">
            <AddTodo />
          </div>
          <TodoList />
        </div>

        <p className="mt-4 text-center text-xs text-gray-400">
          Open this app in another tab — changes sync in real-time via ElectricSQL
        </p>
      </div>
    </div>
  )
}
