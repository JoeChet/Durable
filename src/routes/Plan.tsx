import { Link } from 'react-router-dom'
import { useProfile } from '../profile/ProfileContext'
import { useTrainingLog } from '../training/TrainingLogContext'

interface Exercise {
  name: string
  cue: string
}

function getNumSessions(s: string): number {
  if (s === '4+') return 4
  const n = Number(s)
  return Number.isNaN(n) ? 3 : Math.max(1, Math.min(4, n))
}

function getMinutes(s: string): number {
  if (s === '30+ minutes') return 30
  const n = Number(s.split(' ')[0])
  return Number.isNaN(n) ? 15 : n
}

const strengthPool: Exercise[] = [
  { name: 'Single-Leg Glute Bridge (Eccentric Hold)', cue: '3 x 20–30s/leg' },
  { name: 'Single-Leg Glute Bridge (Concentric Reps)', cue: '3 x 8–12/leg' },
  { name: 'Nordic Hamstring Eccentrics', cue: '3 x 4–6 slow lowerings' },
  { name: 'Supine Heel Drag (Hamstring Curl)', cue: '3 x 8–12' },
  { name: 'Side-Lying Hip Abduction', cue: '3 x 12–15/side' },
  { name: 'Reverse Hyperextension', cue: '3 x 10–12' },
]

const mobilityPool: Exercise[] = [
  { name: 'Hip Flexor Stretch', cue: '2 x 30–45s/side' },
  { name: 'Pigeon Stretch', cue: '2 x 30–45s/side' },
  { name: 'Hamstring Strap Stretch', cue: '2 x 30–45s/side' },
  { name: 'Glute Figure-4 Stretch', cue: '2 x 30–45s/side' },
]

function planFor(minutes: number) {
  if (minutes <= 10) return { warmup: '2 min', strengthCount: 2, mobilityCount: 1 }
  if (minutes <= 15) return { warmup: '3 min', strengthCount: 3, mobilityCount: 1 }
  if (minutes <= 20) return { warmup: '4 min', strengthCount: 4, mobilityCount: 1 }
  return { warmup: '5 min', strengthCount: 5, mobilityCount: 2 }
}

export default function PlanPage() {
  const { profile } = useProfile()
  const { state, canAdvanceWeek, advanceWeek } = useTrainingLog()
  const numSessions = getNumSessions(profile.sessionsPerWeek || '3')
  const minutes = getMinutes(profile.sessionLength || '15 minutes')
  const cfg = planFor(minutes)

  const sessions = Array.from({ length: numSessions }, (_, i) => {
    // Rotate through the pools so consecutive sessions differ
    const strength: Exercise[] = []
    for (let k = 0; k < cfg.strengthCount; k++) {
      strength.push(strengthPool[(i * 3 + k) % strengthPool.length])
    }
    const mobility: Exercise[] = []
    for (let k = 0; k < cfg.mobilityCount; k++) {
      mobility.push(mobilityPool[(i * 2 + k) % mobilityPool.length])
    }
    return { index: i + 1, strength, mobility }
  })

  const nextWeek = Math.min(8, (state.currentWeek || 1) + 1)
  const canGoNext = canAdvanceWeek(numSessions) && (state.currentWeek || 1) < 8

  return (
    <div className="page">
      <header className="header">
        <h1>My Personalised Plan</h1>
        <p className="subtitle">Week {state.currentWeek || 1} · {numSessions} sessions/week · ~{minutes} min each</p>
      </header>

      <div className="plan-grid">
        {sessions.map((s) => (
          <Link key={s.index} className="plan-card" to={`/plan/session/${s.index}`}>
            <div className="tag">Session {s.index}</div>
            <div className="section">
              <div className="section-title">Warm‑up</div>
              <div>Light cardio + dynamic hips ({cfg.warmup})</div>
            </div>
            <div className="section">
              <div className="section-title">Strength</div>
              <ul>
                {s.strength.map((ex, idx) => (
                  <li key={idx}><strong>{ex.name}</strong> — {ex.cue}</li>
                ))}
              </ul>
            </div>
            <div className="section">
              <div className="section-title">Mobility</div>
              <ul>
                {s.mobility.map((ex, idx) => (
                  <li key={idx}><strong>{ex.name}</strong> — {ex.cue}</li>
                ))}
              </ul>
            </div>
          </Link>
        ))}
      </div>

      <div className="actions" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <span className="hint">{canGoNext ? 'All sessions complete' : 'Complete all sessions to unlock next week'}</span>
        <button className="btn-medium" onClick={advanceWeek} disabled={!canGoNext}>Week {nextWeek}</button>
        <button className="secondary" disabled={!canGoNext} aria-label="Next week" onClick={advanceWeek}>→</button>
        <Link className="secondary" to="/done">Back to Results</Link>
      </div>
    </div>
  )
} 