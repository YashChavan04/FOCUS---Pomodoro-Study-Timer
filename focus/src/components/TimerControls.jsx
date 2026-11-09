import { Pause, Play, RotateCcw } from 'lucide-react'

export default function TimerControls({ isRunning, onStart, onPause, onReset }) {
  return (
    <div className="timer-controls">
      <button className="reset-button" onClick={onReset} aria-label="Reset timer"><RotateCcw size={18} /></button>
      {isRunning ? (
        <button className="primary-button" onClick={onPause}><Pause size={18} fill="currentColor" /> Pause</button>
      ) : (
        <button className="primary-button" onClick={onStart}><Play size={18} fill="currentColor" /> Start focus</button>
      )}
    </div>
  )
}
