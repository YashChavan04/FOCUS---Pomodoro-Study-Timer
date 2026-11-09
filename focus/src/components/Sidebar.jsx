import { BarChart3, Clock3, History, Settings, Target } from 'lucide-react'

const items = [
  { id: 'timer', label: 'Focus timer', icon: Clock3 },
  { id: 'stats', label: 'Your progress', icon: BarChart3 },
  { id: 'history', label: 'Session history', icon: History },
]

export default function Sidebar({ activeView, onNavigate }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#timer" onClick={() => onNavigate('timer')}>
        <span className="brand-mark"><Target size={21} /></span>
        <span>FOCUS<span className="brand-dot">.</span></span>
      </a>
      <div className="side-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        {items.map(item => {
          const Icon = item.icon
          return (
            <button key={item.id} className={`nav-item ${activeView === item.id ? 'active' : ''}`} onClick={() => onNavigate(item.id)}>
              <Icon size={18} /><span>{item.label}</span>
            </button>
          )
        })}
      </nav>
      <div className="sidebar-bottom">
        <div className="side-label">PREFERENCES</div>
        <button className={`nav-item ${activeView === 'settings' ? 'active' : ''}`} onClick={() => onNavigate('settings')}>
          <Settings size={18} /><span>Settings</span>
        </button>
        <div className="sidebar-note">
          <div className="note-icon">✦</div>
          <strong>Small steps add up.</strong>
          <p>Focus on one thing at a time. You've got this.</p>
        </div>
        <div className="sidebar-foot">Made for better study sessions</div>
      </div>
    </aside>
  )
}
