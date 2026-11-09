import { Save, Volume2 } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Settings({ settings, onSave }) {
  const [form, setForm] = useState(settings)
  useEffect(() => setForm(settings), [settings])
  const update = (key, value) => setForm(current => ({ ...current, [key]: Number(value) }))
  const submit = event => {
    event.preventDefault()
    onSave(form)
  }
  return (
    <section className="content-card settings-card">
      <div className="card-heading"><div><span className="section-kicker">MAKE IT YOURS</span><h2>Timer settings</h2><p>Choose durations that work for your study rhythm.</p></div></div>
      <form onSubmit={submit} className="settings-form">
        <label>Focus duration <span><input type="number" min="1" max="120" value={form.focus} onChange={e => update('focus', e.target.value)} /> min</span></label>
        <label>Short break <span><input type="number" min="1" max="60" value={form.shortBreak} onChange={e => update('shortBreak', e.target.value)} /> min</span></label>
        <label>Long break <span><input type="number" min="1" max="90" value={form.longBreak} onChange={e => update('longBreak', e.target.value)} /> min</span></label>
        <label>Long break after <span><input type="number" min="2" max="10" value={form.longBreakEvery} onChange={e => update('longBreakEvery', e.target.value)} /> sessions</span></label>
        <button className="primary-button save-button" type="submit"><Save size={17} /> Save settings</button>
      </form>
      <div className="settings-note"><Volume2 size={17} /><span>When a timer ends, FOCUS uses a gentle browser notification sound. Your browser may require an interaction before playing audio.</span></div>
    </section>
  )
}
