import { Link } from 'react-router-dom'
import { strengthTests } from '../tests/testsData'
import { useTests } from '../tests/TestContext'

export default function TestsSummaryPage() {
  const { state, reset } = useTests()

  return (
    <div className="page">
      <header className="header">
        <h1>Durable</h1>
        <p className="subtitle">Strength Assessment Complete</p>
      </header>

      <section className="field">
        <h2>Your Results</h2>
        <ul>
          {strengthTests.map((t, i) => (
            <li key={t.id}>
              <strong>{t.title}</strong>: {state.results[t.id] ?? '—'} {state.results[t.id] != null ? t.metric : ''}
              {' '}
              <Link to={`/tests/${i}`}>Edit</Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="actions" style={{ display: 'flex', gap: '0.5rem' }}>
        <button className="primary" onClick={reset}>Restart Tests</button>
        <Link className="primary" to="/done">Finish</Link>
      </div>
    </div>
  )
} 