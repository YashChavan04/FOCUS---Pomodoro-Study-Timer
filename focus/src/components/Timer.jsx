import { CheckCircle2, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import ModeSelector from './ModeSelector'
import TimerControls from './TimerControls'

function splitTime(total) {
  return {
    hours: Math.floor(total / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  }
}

export default function Timer({ timer, settings, onModeSelect, onDurationChange }) {
  const [parts, setParts] = useState(splitTime(timer.focusSeconds))
  const presets = [{ label: '15 min', seconds: 900 }, { label: '25 min', seconds: 1500 }, { label: '45 min', seconds: 2700 }, { label: '50 min', seconds: 3000 }]

  useEffect(() => {
    setParts(splitTime(timer.focusSeconds))
  }, [timer.focusSeconds])

  const duration = timer.mode === 'focus' ? timer.focusSeconds : timer.mode === 'shortBreak' ? settings.shortBreak * 60 : settings.longBreak * 60
  const circumference = 2 * Math.PI * 116
  const offset = circumference * (1 - timer.progress)
  const modeLabel = timer.mode === 'focus' ? 'FOCUS BLOCK' : timer.mode === 'shortBreak' ? 'SHORT RESET' : 'LONG RESET'

  const updatePart = (key, value) => {
    const next = { ...parts, [key]: value }
    setParts(next)
    if (key !== 'hours' && Number(value) > 59) return
    if (key === 'hours' && Number(value) > 2) return
    onDurationChange(next)
  }

  return (
    <section className="timer-panel">
      <div className="timer-panel-top">
        <div><span className="section-kicker">THE DEEP WORK ROOM</span><h2>Protect your attention.</h2></div>
        <div className="session-count"><CheckCircle2 size={16} /> {timer.completedInCycle} this cycle</div>
      </div>

      <ModeSelector mode={timer.mode} onSelect={onModeSelect} />

      {timer.mode === 'focus' && (
        <div className="duration-editor">
          <div className="duration-editor-head">
            <span>SET YOUR FOCUS LENGTH</span>
            <span className="editor-hint">Hours · Minutes · Seconds</span>
          </div>
          <div className="time-fields">
            {[
              ['hours', 'HH', 2],
              ['minutes', 'MM', 59],
              ['seconds', 'SS', 59],
            ].map(([key, label, max]) => (
              <label className="time-field" key={key}>
                <input
                  aria-label={`${key} for focus duration`}
                  type="number"
                  min="0"
                  max={max}
                  value={parts[key]}
                  disabled={timer.isRunning}
                  onChange={event => updatePart(key, event.target.value)}
                />
                <span>{label}</span>
              </label>
            ))}
            <button className="apply-time" disabled={timer.isRunning} onClick={() => onDurationChange(parts)}>Apply</button>
          </div>
          <div className="duration-presets">
            {presets.map(preset => (
              <button key={preset.label} disabled={timer.isRunning} onClick={() => {
                const next = splitTime(preset.seconds)
                setParts(next)
                onDurationChange(next)
              }}>{preset.label}</button>
            ))}
          </div>
        </div>
      )}

      <div className="timer-wrap">
        <svg className="timer-ring" viewBox="0 0 260 260" aria-hidden="true">
          <circle className="ring-track" cx="130" cy="130" r="116" />
          <circle className="ring-progress" cx="130" cy="130" r="116" strokeDasharray={circumference} strokeDashoffset={offset} />
        </svg>
        <div className="timer-center">
          <span className="timer-mode-label">{modeLabel}</span>
          <strong className="timer-time">{timer.timeLabel}</strong>
          <span className="timer-caption">{timer.isRunning ? 'Stay with the work.' : 'Begin when you are ready.'}</span>
        </div>
      </div>

      <TimerControls isRunning={timer.isRunning} onStart={timer.start} onPause={timer.pause} onReset={timer.reset} />
      <div className="timer-tip"><Sparkles size={15} /><span>{timer.mode === 'focus' ? `A ${timer.timeLabel} block. One thing at a time.` : `Take this ${duration / 60}-minute pause away from your screen.`}</span></div>
    </section>
  )
}
