import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'src/index.css'
import App from 'src/App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Built pages arrive with their HTML. The dev server and 404.html start empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
