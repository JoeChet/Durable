import { type FormEvent, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProfile } from '../profile/ProfileContext'

export default function NamePage() {
  const { profile, setProfile } = useProfile()
  const [name, setName] = useState(profile.name)
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setProfile({ ...profile, name: name.trim() })
    navigate('/age')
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
          <label htmlFor="name">1. Name</label>
          <p className="hint">What’s your name?</p>
          <input
            id="name"
            ref={inputRef}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </section>

        <div className="actions" style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="button" className="secondary" onClick={goBack}>Back</button>
          <button type="submit" className="primary" disabled={!name.trim()}>Next</button>
        </div>
      </form>
    </div>
  )
} 