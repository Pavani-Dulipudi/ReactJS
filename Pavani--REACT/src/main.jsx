import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Name from './StateManagement/Name.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Name/>
  </StrictMode>,
)
