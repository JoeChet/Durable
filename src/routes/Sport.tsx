import { type ChangeEvent, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfile, type SportOption } from '../profile/ProfileContext'

export default function SportPage() {
  const { profile, setProfile } = useProfile()
  const navigate = useNavigate()
  const [other, setOther] = useState(profile.otherSport)
  const otherRef = useRef<HTMLInputElement | null>(null)

  const options: SportOption[] = ['Running', 'Triathlon', 'Cycling', 'General Fitness', 'Other']
  const isOther = profile.sport === 'Other'

  useEffect(() => {
    if (isOther) otherRef.current?.focus()
  }, [isOther])

  function choose(opt: SportOption) {
    setProfile({ ...profile, sport: opt })
  }

  function onOtherChange(e: ChangeEvent<HTMLInputElement>) {
    const v = e.target.value
    setOther(v)
    setProfile({ ...profile, otherSport: v })
  }

  function goNext() {
    if (!profile.sport) return
    if (profile.sport === 'Other' && !other.trim()) return
    navigate('/sessions')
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
          <legend>4. Primary Sport</legend>
          <p className="hint">What’s your main sport or activity right now?</p>
          <div className="choices">
            {options.map((opt) => (
              <label className="choice" key={opt}>
                <input
                  type="radio"
                  name="sport"
                  value={opt}
                  checked={profile.sport === opt}
                  onChange={() => choose(opt)}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>

          {isOther && (
            <div className="field nested">
              <label htmlFor="otherSport">Other</label>
              <input
                id="otherSport"
                ref={otherRef}
                type="text"
                value={other}
                onChange={onOtherChange}
                placeholder="Please specify"
              />
            </div>
          )}
        </fieldset>
      </section>

      <div className="actions" style={{ display: 'flex', gap: '0.5rem' }}>
        <button type="button" className="secondary" onClick={goBack}>Back</button>
        <button type="button" className="primary" onClick={goNext} disabled={!profile.sport || (profile.sport === 'Other' && !other.trim())}>Next</button>
      </div>
    </div>
  )
} 