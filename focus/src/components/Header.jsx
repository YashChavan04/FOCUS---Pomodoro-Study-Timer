import { Bell, CalendarDays } from 'lucide-react'

export default function Header({ title, subtitle }) {
  const date = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())
  return (
    <header className="top-header">
      <div>
        <div className="eyebrow"><CalendarDays size={14} /> {date}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="header-actions">
        <span className="status-pill"><span className="status-dot" /> Your personal focus space</span>
        <span className="avatar" aria-label="User profile">Y</span>
      </div>
    </header>
  )
}
