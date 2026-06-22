import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import Posts from './Second.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Posts />
  </StrictMode>,
)
