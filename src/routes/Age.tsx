import { type FormEvent, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfile } from '../profile/ProfileContext'

export default function AgePage() {
  const { profile, setProfile } = useProfile()
  const [age, setAge] = useState(profile.age)
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function isValidAge(value: string) {
    const n = Number(value)
    return !!value.trim() && !Number.isNaN(n) && n > 0
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!isValidAge(age)) return
    setProfile({ ...profile, age: age.trim() })
    navigate('/sex')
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

      <form className="form" onSubmit={onSubmit} noValidate>
        <section className="field">
          <label htmlFor="age">2. Age</label>
          <p className="hint">How old are you?</p>
          <input
            id="age"
            ref={inputRef}
            type="number"
            inputMode="numeric"
            min={1}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="e.g. 28"
          />
        </section>

        <div className="actions" style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="button" className="secondary" onClick={goBack}>Back</button>
          <button type="submit" className="primary" disabled={!isValidAge(age)}>Next</button>
        </div>
      </form>
    </div>
  )
} 