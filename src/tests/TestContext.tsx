import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { strengthTests } from './testsData'

export type TestResultValue = number // either seconds or reps as a number

export interface TestsState {
  // map of testId to result value
  results: Record<string, TestResultValue | undefined>
}

const LOCAL_STORAGE_KEY = 'durable:tests'

const defaultState: TestsState = {
  results: {},
}

interface TestContextValue {
  state: TestsState
  setResult: (testId: string, value: TestResultValue) => void
  reset: () => void
  allCompleted: boolean
}

const TestContext = createContext<TestContextValue | undefined>(undefined)

export function TestProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<TestsState>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
      if (raw) return JSON.parse(raw) as TestsState
    } catch {}
    return defaultState
  })

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state))
    } catch {}
  }, [state])

  const allCompleted = useMemo(() => {
    return strengthTests.every((t) => typeof state.results[t.id] === 'number')
  }, [state])

  const value = useMemo<TestContextValue>(() => ({
    state,
    setResult: (testId, value) => setState((prev) => ({
      ...prev,
      results: { ...prev.results, [testId]: value },
    })),
    reset: () => setState(defaultState),
    allCompleted,
  }), [state, allCompleted])

  return <TestContext.Provider value={value}>{children}</TestContext.Provider>
}

export function useTests(): TestContextValue {
  const ctx = useContext(TestContext)
  if (!ctx) throw new Error('useTests must be used within TestProvider')
  return ctx
} 