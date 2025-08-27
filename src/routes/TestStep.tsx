import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { strengthTests } from '../tests/testsData'
import { useTests } from '../tests/TestContext'

export default function TestStepPage() {
  const { index } = useParams()
  const stepIndex = useMemo(() => Math.max(0, Math.min(Number(index) || 0, strengthTests.length - 1)), [index])
  const test = strengthTests[stepIndex]

  const { state, setResult } = useTests()

  const navigate = useNavigate()
  const [value, setValue] = useState<string>(state.results[test.id]?.toString() ?? '')
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [test.id])

  function goBack() {
    if (stepIndex > 0) {
      navigate(`/tests/${stepIndex - 1}`)
    } else {
      navigate('/session-length')
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const numeric = Number(value)
    if (!value.trim() || Number.isNaN(numeric) || numeric <= 0) return
    setResult(test.id, numeric)
    if (stepIndex < strengthTests.length - 1) {
      navigate(`/tests/${stepIndex + 1}`)
    } else {
      navigate('/tests/summary')
    }
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Durable</h1>
        <p className="subtitle">Strength Assessment</p>
      </header>

      <section className="field">
        <div className="hint">Test {stepIndex + 1} of {strengthTests.length}</div>
        <h2>{test.title}</h2>
        <ol>
          {test.instructions.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ol>
        <p className="hint">{test.userPrompt}</p>
      </section>

      <form className="form" onSubmit={onSubmit} noValidate>
        <label htmlFor="metric">Your result ({test.metric}):</label>
        <input
          id="metric"
          ref={inputRef}
          type="number"
          inputMode="decimal"
          min={0}
          step={test.metric === 'seconds' ? '0.1' : '1'}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={test.metric === 'seconds' ? 'e.g. 25.5' : 'e.g. 12'}
        />
        <div className="actions" style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="button" className="secondary" onClick={goBack}>Back</button>
          <button className="primary" type="submit" disabled={!value.trim()}>Confirm</button>
        </div>
      </form>
    </div>
  )
} 