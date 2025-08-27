import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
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

function planFor(minutes: number) {
  if (minutes <= 10) return { warmup: '2 min', strengthCount: 2, mobilityCount: 1 }
  if (minutes <= 15) return { warmup: '3 min', strengthCount: 3, mobilityCount: 1 }
  if (minutes <= 20) return { warmup: '4 min', strengthCount: 4, mobilityCount: 1 }
  return { warmup: '5 min', strengthCount: 5, mobilityCount: 2 }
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

export default function SessionDetailPage() {
  const { index } = useParams()
  const sessionIndex = Math.max(1, Number(index) || 1)

  const { profile } = useProfile()
  const { setReps, getReps, setActivation, getActivation, isComplete, submitSession, isSubmitted, clearSession } = useTrainingLog()

  const minutes = getMinutes(profile.sessionLength || '15 minutes')
  const cfg = planFor(minutes)

  const session = useMemo(() => {
    const i = sessionIndex - 1
    const strength: Exercise[] = []
    for (let k = 0; k < cfg.strengthCount; k++) {
      strength.push(strengthPool[(i * 3 + k) % strengthPool.length])
    }
    const mobility: Exercise[] = []
    for (let k = 0; k < cfg.mobilityCount; k++) {
      mobility.push(mobilityPool[(i * 2 + k) % mobilityPool.length])
    }
    return { index: sessionIndex, strength, mobility }
  }, [sessionIndex, cfg])

  // For now, assume 3 sets per strength exercise by cue heuristics
  const setsPerExercise = 3

  const complete = isComplete(session.index, session.strength.length, setsPerExercise)
  const submitted = isSubmitted(session.index)

  return (
    <div className="page">
      <header className="header">
        <h1>Session {session.index}</h1>
        <p className="subtitle">~{minutes} minutes</p>
      </header>

      <section className="field">
        <div className="section-title">Strength Sets</div>
        <div className="table" style={{ gridTemplateColumns: '1.4fr repeat(3, 1fr) repeat(3, 1fr) 0.8fr' }}>
          <div className="table-row table-header">
            <div className="table-cell">Exercise</div>
            {[...Array(setsPerExercise)].map((_, s) => (
              <div key={`r${s}`} className="table-cell">Set {s + 1} (reps)</div>
            ))}
            {[...Array(setsPerExercise)].map((_, s) => (
              <div key={`a${s}`} className="table-cell">Set {s + 1} (activation 1–10)</div>
            ))}
            <div className="table-cell">Rest</div>
          </div>
          {session.strength.map((ex, eIdx) => (
            <div key={eIdx} className="table-row">
              <div className="table-cell"><strong>{ex.name}</strong></div>
              {[...Array(setsPerExercise)].map((_, s) => (
                <div key={`rv${s}`} className="table-cell">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    placeholder="0"
                    value={getReps(session.index, eIdx, s) ?? ''}
                    onChange={(ev) => {
                      const v = Number(ev.target.value)
                      if (!Number.isNaN(v)) setReps(session.index, eIdx, s, v)
                    }}
                    style={{ width: '5rem' }}
                  />
                </div>
              ))}
              {[...Array(setsPerExercise)].map((_, s) => (
                <div key={`av${s}`} className="table-cell">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={10}
                    placeholder="1–10"
                    value={getActivation(session.index, eIdx, s) ?? ''}
                    onChange={(ev) => {
                      const v = Number(ev.target.value)
                      if (!Number.isNaN(v)) setActivation(session.index, eIdx, s, v)
                    }}
                    style={{ width: '5rem' }}
                  />
                </div>
              ))}
              <div className="table-cell">90s</div>
            </div>
          ))}
        </div>
      </section>

      <section className="field">
        <div className="section-title">Mobility</div>
        <ul>
          {session.mobility.map((ex, i) => (
            <li key={i}><strong>{ex.name}</strong> — {ex.cue}</li>
          ))}
        </ul>
      </section>

      <div className="actions" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <Link className="secondary" to="/plan">Back to Plan</Link>
        <button className="secondary" onClick={() => clearSession(session.index)}>Clear This Session</button>
        <button className="primary" disabled={!complete || submitted} onClick={() => submitSession(session.index)}>
          {submitted ? 'Submitted' : 'Submit Session'}
        </button>
      </div>
    </div>
  )
} 