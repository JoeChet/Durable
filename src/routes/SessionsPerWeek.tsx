import { useNavigate } from 'react-router-dom'
import { useProfile, type SessionsPerWeekOption } from '../profile/ProfileContext'

export default function SessionsPerWeekPage() {
  const { profile, setProfile } = useProfile()
  const navigate = useNavigate()

  const options: SessionsPerWeekOption[] = ['1', '2', '3', '4+']

  function choose(opt: SessionsPerWeekOption) {
    setProfile({ ...profile, sessionsPerWeek: opt })
  }

  function goNext() {
    if (!profile.sessionsPerWeek) return
    navigate('/session-length')
  }

  function goBack() {
    navigate(-1)
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Durable</h1>
        <p className="subtitle">Build a resilient posterior chain.</p>
      </header>

      <section className="field">
        <fieldset>
          <legend>5. Sessions per week</legend>
          <p className="hint">How many durable sessions can you commit to per week?</p>
          <div className="choices">
            {options.map((opt) => (
              <label className="choice" key={opt}>
                <input
                  type="radio"
                  name="sessionsPerWeek"
                  value={opt}
                  checked={profile.sessionsPerWeek === opt}
                  onChange={() => choose(opt)}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </section>

      <div className="actions" style={{ display: 'flex', gap: '0.5rem' }}>
        <button type="button" className="secondary" onClick={goBack}>Back</button>
        <button type="button" className="primary" onClick={goNext} disabled={!profile.sessionsPerWeek}>Next</button>
      </div>
    </div>
  )
} 