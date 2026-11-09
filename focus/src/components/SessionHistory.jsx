import { Clock3, Coffee, Brain, Trash2 } from 'lucide-react'
import { formatDuration } from '../utils/dateUtils'

export default function SessionHistory({ sessions, onClear }) {
  const recent = [...sessions].slice(-8).reverse()
  return (
    <section className="content-card history-card">
      <div className="card-heading"><div><span className="section-kicker">YOUR ACTIVITY</span><h2>Recent sessions</h2></div><button className="text-button" onClick={onClear} disabled={!sessions.length}><Trash2 size={14} /> Clear history</button></div>
      {recent.length === 0 ? (
        <div className="empty-state"><div className="empty-icon"><Clock3 size={22} /></div><strong>No sessions yet</strong><p>Complete your first focus session and it’ll show up here.</p></div>
      ) : (
        <div className="session-list">
          {recent.map(session => (
            <div className="session-row" key={session.id}>
              <span className={`session-type-icon ${session.type === 'focus' ? 'focus-type' : 'break-type'}`}>{session.type === 'focus' ? <Brain size={17} /> : <Coffee size={17} />}</span>
              <div className="session-description"><strong>{session.type === 'focus' ? 'Focus session' : 'Break session'}</strong><span>{new Date(session.completedAt).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span></div>
              <strong className="session-duration">{formatDuration(session.seconds ?? session.minutes * 60)}</strong>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
