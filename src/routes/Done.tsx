import { Link } from 'react-router-dom'
import { useProfile } from '../profile/ProfileContext'
import CircularProgress from '../components/CircularProgress'

export default function DonePage() {
  const { profile } = useProfile()

  return (
    <div className="page">
      <header className="header">
        <h1>Durable</h1>
        <p className="subtitle">Profile saved locally on this device.</p>
      </header>

      <section className="field">
        <h2>Your Durability Score</h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem 0' }}>
          <CircularProgress percentage={54} durationMs={2200} />
        </div>
        <div className="actions" style={{ display: 'flex', justifyContent: 'center' }}>
          <Link className="btn-medium" to="/plan">My Personalised Plan</Link>
        </div>
      </section>

      <section className="field">
        <h3>Profile summary</h3>
        <ul>
          <li><strong>Name</strong>: {profile.name}</li>
          <li><strong>Age</strong>: {profile.age}</li>
          <li><strong>Sex</strong>: {profile.sex || '—'}</li>
          <li><strong>Primary Sport</strong>: {profile.sport === 'Other' ? profile.otherSport || 'Other' : profile.sport || '—'}</li>
          <li><strong>Sessions/Week</strong>: {profile.sessionsPerWeek || '—'}</li>
          <li><strong>Session Length</strong>: {profile.sessionLength || '—'}</li>
        </ul>
      </section>

      <div className="actions">
        <Link className="secondary" to="/name">Edit Profile</Link>
      </div>
    </div>
  )
} 