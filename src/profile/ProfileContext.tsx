import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type SexOption = 'Male' | 'Female' | 'Other / Prefer not to say'
export type SportOption = 'Running' | 'Triathlon' | 'Cycling' | 'General Fitness' | 'Other'
export type SessionsPerWeekOption = '1' | '2' | '3' | '4+'
export type SessionLengthOption = '10 minutes' | '15 minutes' | '20 minutes' | '30+ minutes'

export interface UserProfile {
  name: string
  age: string
  sex: SexOption | ''
  sport: SportOption | ''
  otherSport: string
  sessionsPerWeek: SessionsPerWeekOption | ''
  sessionLength: SessionLengthOption | ''
}

const LOCAL_STORAGE_KEY = 'durable:userProfile'

interface ProfileContextValue {
  profile: UserProfile
  setProfile: (next: UserProfile) => void
}

const defaultProfile: UserProfile = {
  name: '',
  age: '',
  sex: '',
  sport: '',
  otherSport: '',
  sessionsPerWeek: '',
  sessionLength: '',
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined)

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
      if (raw) return JSON.parse(raw) as UserProfile
    } catch {}
    return defaultProfile
  })

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(profile))
    } catch {}
  }, [profile])

  const value = useMemo<ProfileContextValue>(() => ({
    profile,
    setProfile: setProfileState,
  }), [profile])

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
} 