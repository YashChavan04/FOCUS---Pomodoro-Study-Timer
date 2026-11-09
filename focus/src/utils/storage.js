const STORAGE_KEY = 'focus-study-data-v1'

export function loadAppData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { sessions: [], settings: { focus: 25, shortBreak: 5, longBreak: 15, longBreakEvery: 4 } }
    const parsed = JSON.parse(raw)
    return {
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      settings: { focus: 25, shortBreak: 5, longBreak: 15, longBreakEvery: 4, ...(parsed.settings || {}) },
    }
  } catch {
    return { sessions: [], settings: { focus: 25, shortBreak: 5, longBreak: 15, longBreakEvery: 4 } }
  }
}

export function saveAppData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (error) {
    console.warn('Could not save FOCUS data:', error)
  }
}
