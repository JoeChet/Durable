import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import NamePage from './routes/Name'
import AgePage from './routes/Age'
import SexPage from './routes/Sex'
import SportPage from './routes/Sport'
import SessionsPerWeekPage from './routes/SessionsPerWeek'
import SessionLengthPage from './routes/SessionLength'
import DonePage from './routes/Done'
import TestStepPage from './routes/TestStep'
import TestsSummaryPage from './routes/TestsSummary'
import PlanPage from './routes/Plan'
import SessionDetailPage from './routes/SessionDetail'

function App() {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<Navigate to="/name" replace />} />
        <Route path="/name" element={<NamePage />} />
        <Route path="/age" element={<AgePage />} />
        <Route path="/sex" element={<SexPage />} />
        <Route path="/sport" element={<SportPage />} />
        <Route path="/sessions" element={<SessionsPerWeekPage />} />
        <Route path="/session-length" element={<SessionLengthPage />} />

        <Route path="/tests/:index" element={<TestStepPage />} />
        <Route path="/tests/summary" element={<TestsSummaryPage />} />

        <Route path="/plan" element={<PlanPage />} />
        <Route path="/plan/session/:index" element={<SessionDetailPage />} />
        <Route path="/done" element={<DonePage />} />
      </Routes>
    </div>
  )
}

export default App
