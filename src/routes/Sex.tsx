import { useNavigate } from 'react-router-dom'
import { useProfile, type SexOption } from '../profile/ProfileContext'

export default function SexPage() {
  const { profile, setProfile } = useProfile()
  const navigate = useNavigate()

  function select(option: SexOption) {
    setProfile({ ...profile, sex: option })
  }

  function goNext() {
    if (!profile.sex) return
    navigate('/sport')
  }

  function goBack() {
    navigate(-1)
  }

  const options: SexOption[] = ['Male', 'Female', 'Other / Prefer not to say']

  return (
    <div className="page">
      <header className="header">
        <h1>Durable</h1>
        <p className="subtitle">Build a resilient posterior chain.</p>
      </header>

      <section className="field">
        <fieldset>
          <legend>3. Sex</legend>
          <p className="hint">What is your sex?</p>
          <div className="choices">
            {options.map((opt) => (
              <label className="choice" key={opt}>
                <input
                  type="radio"
                  name="sex"
                  value={opt}
                  checked={profile.sex === opt}
                  onChange={() => select(opt)}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </section>

      <div className="actions" style={{ display: 'flex', gap: '0.5rem' }}>
        <button type="button" className="secondary" onClick={goBack}>Back</button>
        <button type="button" className="primary" onClick={goNext} disabled={!profile.sex}>Next</button>
      </div>
    </div>
  )
} 