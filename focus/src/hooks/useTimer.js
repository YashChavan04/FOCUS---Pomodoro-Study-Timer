import { useEffect, useRef, useState } from 'react'
import { formatClock } from '../utils/dateUtils'

const toSeconds = value => Math.max(1, Math.round(Number(value) || 1))

export default function useTimer({ settings, onFocusComplete }) {
  const [mode, setMode] = useState('focus')
  const [focusSeconds, setFocusSeconds] = useState(settings.focus * 60)
  const [secondsLeft, setSecondsLeft] = useState(settings.focus * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [completedInCycle, setCompletedInCycle] = useState(0)
  const onCompleteRef = useRef(onFocusComplete)

  useEffect(() => { onCompleteRef.current = onFocusComplete }, [onFocusComplete])

  const durationFor = nextMode => {
    if (nextMode === 'focus') return focusSeconds
    if (nextMode === 'longBreak') return settings.longBreak * 60
    return settings.shortBreak * 60
  }

  useEffect(() => {
    if (!isRunning && mode === 'focus') {
      const defaultSeconds = settings.focus * 60
      setFocusSeconds(defaultSeconds)
      setSecondsLeft(defaultSeconds)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.focus])

  useEffect(() => {
    if (!isRunning) return undefined
    const timerId = window.setInterval(() => {
      setSecondsLeft(current => {
        if (current <= 1) {
          window.clearInterval(timerId)
          setIsRunning(false)
          if (mode === 'focus') {
            const nextCount = completedInCycle + 1
            setCompletedInCycle(nextCount)
            onCompleteRef.current?.(focusSeconds)
            const nextMode = nextCount % settings.longBreakEvery === 0 ? 'longBreak' : 'shortBreak'
            setMode(nextMode)
            return durationFor(nextMode)
          }
          setMode('focus')
          return focusSeconds
        }
        return current - 1
      })
    }, 1000)
    return () => window.clearInterval(timerId)
  }, [isRunning, mode, completedInCycle, settings, focusSeconds])

  const selectMode = nextMode => {
    setIsRunning(false)
    setMode(nextMode)
    setSecondsLeft(durationFor(nextMode))
  }

  const setFocusDuration = ({ hours, minutes, seconds }) => {
    const total = Math.min(7200, Math.max(1, Number(hours || 0) * 3600 + Number(minutes || 0) * 60 + Number(seconds || 0)))
    setIsRunning(false)
    setFocusSeconds(toSeconds(total))
    if (mode === 'focus') setSecondsLeft(toSeconds(total))
  }

  const start = () => setIsRunning(true)
  const pause = () => setIsRunning(false)
  const reset = () => {
    setIsRunning(false)
    setSecondsLeft(durationFor(mode))
  }

  const totalDuration = durationFor(mode)
  const progress = Math.max(0, Math.min(1, 1 - secondsLeft / totalDuration))

  return {
    mode, secondsLeft, isRunning, progress, completedInCycle,
    focusSeconds, timeLabel: formatClock(secondsLeft, true),
    start, pause, reset, selectMode, setFocusDuration,
  }
}
