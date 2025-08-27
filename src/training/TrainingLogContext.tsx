import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export interface SetEntry {
  reps?: number
  activation?: number
}

export interface TrainingLogState {
  currentWeek: number
  sessions: Record<string, Record<number, Record<number, SetEntry | number>>>
  submitted: Record<string, boolean>
}

const DEFAULT_STATE: TrainingLogState = { currentWeek: 1, sessions: {}, submitted: {} }
const LOCAL_STORAGE_KEY = 'durable:trainingLog'

interface TrainingLogContextValue {
  state: TrainingLogState
  setReps: (sessionIndex: number, exerciseIndex: number, setIndex: number, reps: number) => void
  getReps: (sessionIndex: number, exerciseIndex: number, setIndex: number) => number | undefined
  setActivation: (sessionIndex: number, exerciseIndex: number, setIndex: number, activation: number) => void
  getActivation: (sessionIndex: number, exerciseIndex: number, setIndex: number) => number | undefined
  isComplete: (sessionIndex: number, numExercises: number, setsPerExercise: number) => boolean
  submitSession: (sessionIndex: number) => void
  isSubmitted: (sessionIndex: number) => boolean
  canAdvanceWeek: (numSessions: number) => boolean
  advanceWeek: () => void
  clearSession: (sessionIndex: number) => void
}

const TrainingLogContext = createContext<TrainingLogContextValue | undefined>(undefined)

export function TrainingLogProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<TrainingLogState>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as any
        const currentWeek = typeof parsed.currentWeek === 'number' && parsed.currentWeek >= 1 ? parsed.currentWeek : 1
        const sessions = (parsed.sessions as any) || {}
        const submitted = (parsed.submitted as any) || {}
        return { currentWeek, sessions, submitted }
      }
    } catch {}
    return DEFAULT_STATE
  })

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state))
    } catch {}
  }, [state])

  const currentWeek = state.currentWeek || 1
  const keyFor = (sessionIndex: number) => `${currentWeek}-${sessionIndex}`

  function upsertSetEntry(prev: TrainingLogState, sessionIndex: number, exerciseIndex: number, setIndex: number, patch: Partial<SetEntry>): TrainingLogState {
    const sessionKey = keyFor(sessionIndex)
    const nextSessions = { ...prev.sessions }
    const exercises = { ...(nextSessions[sessionKey] || {}) }
    const sets = { ...(exercises[exerciseIndex] || {}) }
    const existing = sets[setIndex]
    const merged: SetEntry = typeof existing === 'number' ? { reps: existing, ...patch } : { ...(existing || {}), ...patch }
    sets[setIndex] = merged
    exercises[exerciseIndex] = sets
    nextSessions[sessionKey] = exercises
    return { ...prev, sessions: nextSessions }
  }

  function getEntry(sessionIndex: number, exerciseIndex: number, setIndex: number): SetEntry | number | undefined {
    const sessionKey = keyFor(sessionIndex)
    const byWeek = state.sessions[sessionKey]?.[exerciseIndex]?.[setIndex]
    if (byWeek !== undefined) return byWeek
    // Back-compat: read legacy numeric-keyed sessions (week-agnostic)
    const legacy = (state.sessions as any)[sessionIndex]?.[exerciseIndex]?.[setIndex]
    return legacy
  }

  const value = useMemo<TrainingLogContextValue>(() => ({
    state,
    setReps: (sessionIndex, exerciseIndex, setIndex, reps) => {
      setState((prev) => upsertSetEntry(prev, sessionIndex, exerciseIndex, setIndex, { reps }))
    },
    getReps: (sessionIndex, exerciseIndex, setIndex) => {
      const entry = getEntry(sessionIndex, exerciseIndex, setIndex)
      if (typeof entry === 'number') return entry
      return entry?.reps
    },
    setActivation: (sessionIndex, exerciseIndex, setIndex, activation) => {
      setState((prev) => upsertSetEntry(prev, sessionIndex, exerciseIndex, setIndex, { activation }))
    },
    getActivation: (sessionIndex, exerciseIndex, setIndex) => {
      const entry = getEntry(sessionIndex, exerciseIndex, setIndex)
      if (typeof entry === 'number') return undefined
      return entry?.activation
    },
    isComplete: (sessionIndex, numExercises, setsPerExercise) => {
      for (let e = 0; e < numExercises; e++) {
        for (let s = 0; s < setsPerExercise; s++) {
          const entry = getEntry(sessionIndex, e, s)
          const reps = typeof entry === 'number' ? entry : entry?.reps
          const act = typeof entry === 'number' ? undefined : entry?.activation
          if (reps == null || reps <= 0) return false
          if (act == null || act < 1 || act > 10) return false
        }
      }
      return true
    },
    submitSession: (sessionIndex) => {
      const sessionKey = keyFor(sessionIndex)
      setState((prev) => ({ ...prev, submitted: { ...prev.submitted, [sessionKey]: true } }))
    },
    isSubmitted: (sessionIndex) => {
      const sessionKey = keyFor(sessionIndex)
      if (state.submitted?.[sessionKey]) return true
      // Back-compat legacy submission
      return !!(state.submitted as any)[sessionIndex]
    },
    canAdvanceWeek: (numSessions) => {
      for (let s = 1; s <= numSessions; s++) {
        if (!value.isSubmitted(s)) return false
      }
      return currentWeek < 8
    },
    advanceWeek: () => {
      setState((prev) => ({ ...prev, currentWeek: Math.min(8, (prev.currentWeek || 1) + 1) }))
    },
    clearSession: (sessionIndex) => {
      setState((prev) => {
        const sessionKey = keyFor(sessionIndex)
        const nextSessions: any = { ...prev.sessions }
        delete nextSessions[sessionKey]
        // Also clear legacy (pre-week) keys
        delete nextSessions[sessionIndex]
        const nextSubmitted: any = { ...prev.submitted }
        delete nextSubmitted[sessionKey]
        delete nextSubmitted[sessionIndex]
        return { ...prev, sessions: nextSessions, submitted: nextSubmitted }
      })
    },
  }), [state])

  return <TrainingLogContext.Provider value={value}>{children}</TrainingLogContext.Provider>
}

export function useTrainingLog(): TrainingLogContextValue {
  const ctx = useContext(TrainingLogContext)
  if (!ctx) throw new Error('useTrainingLog must be used within TrainingLogProvider')
  return ctx
} 