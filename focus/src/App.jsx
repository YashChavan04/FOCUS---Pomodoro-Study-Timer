import { useCallback, useEffect, useMemo, useState } from 'react'
import { Bell, Sparkles } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Timer from './components/Timer'
import Stats from './components/Stats'
import SessionHistory from './components/SessionHistory'
import Settings from './components/Settings'
import useTimer from './hooks/useTimer'
import { loadAppData, saveAppData } from './utils/storage'
import { localDateKey, previousDateKey } from './utils/dateUtils'
import './App.css'

const initialData = loadAppData()

function playNotification() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return
    const context = new AudioContextClass()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(660, context.currentTime)
    oscillator.frequency.setValueAtTime(880, context.currentTime + 0.16)
    gain.gain.setValueAtTime(0.0001, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.48)
    oscillator.start()
    oscillator.stop(context.currentTime + 0.5)
    oscillator.onended = () => context.close()
  } catch {
    // Audio is optional; the timer still works if the browser blocks it.
  }
}

export default function App() {
  const [settings, setSettings] = useState(initialData.settings)
  const [sessions, setSessions] = useState(initialData.sessions)
  const [activeView, setActiveView] = useState('timer')
  const [notice, setNotice] = useState('')

  useEffect(() => saveAppData({ settings, sessions }), [settings, sessions])

  const addFocusSession = useCallback(seconds => {
    setSessions(current => [...current, {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      type: 'focus',
      seconds,
      completedAt: new Date().toISOString(),
    }])
    setNotice('Focus session completed. Nice work!')
    playNotification()
    window.setTimeout(() => setNotice(''), 4000)
  }, [])

  const timer = useTimer({ settings, onFocusComplete: addFocusSession })

  const todayKey = localDateKey()
  const yesterdayKey = previousDateKey()
  const todaySessions = sessions.filter(item => localDateKey(new Date(item.completedAt)) === todayKey)
  const todayMinutes = todaySessions.reduce((sum, item) => sum + (item.seconds ?? item.minutes * 60), 0)

  const weeklyMinutes = useMemo(() => {
    const cutoff = new Date()
    cutoff.setHours(0, 0, 0, 0)
    cutoff.setDate(cutoff.getDate() - 6)
    return sessions.reduce((sum, item) => new Date(item.completedAt) >= cutoff ? sum + (item.seconds ?? item.minutes * 60) : sum, 0)
  }, [sessions])

  const streak = useMemo(() => {
    const activeDays = new Set(sessions.map(item => localDateKey(new Date(item.completedAt))))
    if (!activeDays.size) return 0
    let cursor = activeDays.has(todayKey) ? new Date() : new Date(Date.now() - 86400000)
    let count = 0
    while (activeDays.has(localDateKey(cursor))) {
      count += 1
      cursor.setDate(cursor.getDate() - 1)
    }
    return count
  }, [sessions, todayKey, yesterdayKey])

  const saveSettings = next => {
    setSettings({
      focus: clamp(next.focus, 1, 120),
      shortBreak: clamp(next.shortBreak, 1, 60),
      longBreak: clamp(next.longBreak, 1, 90),
      longBreakEvery: clamp(next.longBreakEvery, 2, 10),
    })
    timer.reset()
    setNotice('Settings saved.')
    window.setTimeout(() => setNotice(''), 3000)
  }

  const titleMap = {
    timer: ['Good to see you.', 'Ready to make a little progress today?'],
    stats: ['Your progress.', 'Every focused minute counts.'],
    history: ['Session history.', 'A record of the work you’ve put in.'],
    settings: ['Make it yours.', 'Set up a rhythm that works for you.'],
  }
  const [title, subtitle] = titleMap[activeView]

  return (
    <div className="app-shell">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      <main className="main-content">
        <Header title={title} subtitle={subtitle} />
        {notice && <div className="toast" role="status"><Bell size={16} />{notice}</div>}

        {activeView === 'timer' && (
          <>
            <div className="welcome-banner"><div className="banner-sparkle"><Sparkles size={19} /></div><div><strong>A calmer way to get things done</strong><p>Pick one task, start the timer, and give it your full attention.</p></div></div>
            <Stats todayMinutes={todayMinutes} todaySessions={todaySessions.length} streak={streak} weeklyMinutes={weeklyMinutes} />
            <div className="dashboard-grid">
              <Timer timer={timer} settings={settings} onModeSelect={timer.selectMode} onDurationChange={timer.setFocusDuration} />
              <SessionHistory sessions={todaySessions} onClear={() => setSessions(current => current.filter(item => localDateKey(new Date(item.completedAt)) !== todayKey))} />
            </div>
          </>
        )}

        {activeView === 'stats' && (
          <>
            <Stats todayMinutes={todayMinutes} todaySessions={todaySessions.length} streak={streak} weeklyMinutes={weeklyMinutes} />
            <SessionHistory sessions={sessions} onClear={() => setSessions([])} />
          </>
        )}

        {activeView === 'history' && <SessionHistory sessions={sessions} onClear={() => setSessions([])} />}
        {activeView === 'settings' && <Settings settings={settings} onSave={saveSettings} />}
        <footer className="app-footer"><span>FOCUS<span className="brand-dot">.</span></span><span>One session at a time.</span></footer>
      </main>
    </div>
  )
}

function clamp(value, min, max) {
  const number = Number(value)
  return Number.isFinite(number) ? Math.min(max, Math.max(min, Math.round(number))) : min
}
