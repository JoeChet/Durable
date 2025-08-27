import { useNavigate } from 'react-router-dom'
import { useProfile, type SessionLengthOption } from '../profile/ProfileContext'

export default function SessionLengthPage() {
  const { profile, setProfile } = useProfile()
  const navigate = useNavigate()

  const options: SessionLengthOption[] = ['10 minutes', '15 minutes', '20 minutes', '30+ minutes']

  function choose(opt: SessionLengthOption) {
    setProfile({ ...profile, sessionLength: opt })
  }

  function goNext() {
    if (!profile.sessionLength) return
    navigate('/tests/0')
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
          <legend>6. Session length</legend>
          <p className="hint">How much time do you have per durable session?</p>
          <div className="choices">
            {options.map((opt) => (
              <label className="choice" key={opt}>
                <input
                  type="radio"
                  name="sessionLength"
                  value={opt}
                  checked={profile.sessionLength === opt}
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
        <button type="button" className="primary" onClick={goNext} disabled={!profile.sessionLength}>Next</button>
      </div>
    </div>
  )
} 