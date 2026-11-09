import { Flame, Goal, Timer, TrendingUp } from 'lucide-react'
import { formatDuration } from '../utils/dateUtils'

function StatCard({ icon: Icon, label, value, hint, tone }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
      <div className="stat-copy"><span>{label}</span><strong>{value}</strong><small>{hint}</small></div>
    </article>
  )
}

export default function Stats({ todayMinutes, todaySessions, streak, weeklyMinutes }) {
  return (
    <section className="stats-grid">
      <StatCard icon={Timer} label="Focus time today" value={formatDuration(todayMinutes)} hint="Time spent in focus mode" tone="purple" />
      <StatCard icon={Goal} label="Sessions completed" value={todaySessions} hint="Completed focus sessions" tone="green" />
      <StatCard icon={Flame} label="Current streak" value={`${streak} ${streak === 1 ? 'day' : 'days'}`} hint="Keep your momentum going" tone="orange" />
      <StatCard icon={TrendingUp} label="This week" value={formatDuration(weeklyMinutes)} hint="Your last 7 days of focus" tone="blue" />
    </section>
  )
}
