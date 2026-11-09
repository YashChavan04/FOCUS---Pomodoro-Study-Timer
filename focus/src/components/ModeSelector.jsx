import { Brain, Coffee, CupSoda } from 'lucide-react'

const modes = [
  { id: 'focus', label: 'Focus', icon: Brain },
  { id: 'shortBreak', label: 'Short break', icon: Coffee },
  { id: 'longBreak', label: 'Long break', icon: CupSoda },
]

export default function ModeSelector({ mode, onSelect }) {
  return (
    <div className="mode-selector" role="group" aria-label="Timer mode">
      {modes.map(item => {
        const Icon = item.icon
        return (
          <button key={item.id} className={`mode-button ${mode === item.id ? 'selected' : ''}`} onClick={() => onSelect(item.id)}>
            <Icon size={15} /> {item.label}
          </button>
        )
      })}
    </div>
  )
}
