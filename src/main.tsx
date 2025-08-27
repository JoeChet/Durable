import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { ProfileProvider } from './profile/ProfileContext'
import { TestProvider } from './tests/TestContext'
import { TrainingLogProvider } from './training/TrainingLogContext'
import ErrorBoundary from './components/ErrorBoundary'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
        <ProfileProvider>
          <TestProvider>
            <TrainingLogProvider>
              <App />
            </TrainingLogProvider>
          </TestProvider>
        </ProfileProvider>
      </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
)
