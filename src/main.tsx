import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App'
import { ProgressProvider } from './state/progress'
import { SimProvider } from './sim/context'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <ProgressProvider>
        <SimProvider>
          <App />
        </SimProvider>
      </ProgressProvider>
    </HashRouter>
  </StrictMode>,
)
