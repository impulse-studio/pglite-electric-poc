import { PGlite } from '@electric-sql/pglite'
import { live } from '@electric-sql/pglite/live'
import { electricSync } from '@electric-sql/pglite-sync'

const ELECTRIC_URL = import.meta.env.VITE_ELECTRIC_URL ?? 'http://localhost:3000'

// Create PGlite instance with IndexedDB persistence and Electric sync extension.
// The electricSync extension is exposed as `db.sync`.
export const db = await PGlite.create({
  dataDir: 'idb://pglite-electric-poc',
  extensions: {
    sync: electricSync(),
    live,
  },
})

// Create the todos table if it doesn't exist locally
await db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
`)

// Sync todos shape from the Electric service into local PGlite
await db.sync.syncShapeToTable({
  shape: {
    url: `${ELECTRIC_URL}/v1/shape`,
    params: {
      table: 'todos',
    },
  },
  table: 'todos',
  primaryKey: ['id'],
  shapeKey: 'todos',
})

export type Todo = {
  id: string
  title: string
  completed: boolean
  created_at: string
}
