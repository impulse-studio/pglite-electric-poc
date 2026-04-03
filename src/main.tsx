import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { PGliteProvider } from '@electric-sql/pglite-react'
import { db } from './db'

const root = document.getElementById('root')!
createRoot(root).render(
  <StrictMode>
    <PGliteProvider db={db}>
      <App />
    </PGliteProvider>
  </StrictMode>,
)
