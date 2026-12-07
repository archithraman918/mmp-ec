import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

/**
 * Everything the student does is kept in this one object and mirrored to
 * localStorage. Nothing is ever sent anywhere: there is no backend, no
 * analytics and no network request in this application.
 */
export interface Progress {
  /** First answer to a predict-before-reveal question. */
  predictions: Record<string, string>
  /** Answer given after seeing what the simulation actually does. */
  revisions: Record<string, string>
  /** Free-text reflections, never graded. */
  reflections: Record<string, string>
  /** Identity votes cast in Story Mode and the laboratory. */
  votes: Record<string, string>
  chaptersCompleted: string[]
  conceptsViewed: string[]
  pre: Record<string, string>
  post: Record<string, string>
  quiz: Record<string, string>
  settings: {
    /** When false the app suppresses non-essential animation. */
    motion: boolean
  }
}

const STORAGE_KEY = 'where-am-i:progress:v1'

const EMPTY: Progress = {
  predictions: {},
  revisions: {},
  reflections: {},
  votes: {},
  chaptersCompleted: [],
  conceptsViewed: [],
  pre: {},
  post: {},
  quiz: {},
  settings: { motion: true },
}

function load(): Progress {
  if (typeof window === 'undefined') return EMPTY
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<Progress>
    return {
      ...EMPTY,
      ...parsed,
      settings: { ...EMPTY.settings, ...(parsed.settings ?? {}) },
    }
  } catch {
    return EMPTY
  }
}

interface ProgressContextValue {
  progress: Progress
  record: (bucket: RecordBucket, key: string, value: string) => void
  completeChapter: (id: string) => void
  viewConcept: (id: string) => void
  setMotion: (on: boolean) => void
  resetAll: () => void
}

export type RecordBucket =
  | 'predictions'
  | 'revisions'
  | 'reflections'
  | 'votes'
  | 'pre'
  | 'post'
  | 'quiz'

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(load)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Private browsing or a full quota. The app stays usable, it just forgets.
    }
  }, [progress])

  useEffect(() => {
    document.documentElement.classList.toggle('motion-off', !progress.settings.motion)
  }, [progress.settings.motion])

  const record = useCallback((bucket: RecordBucket, key: string, value: string) => {
    setProgress((p) => ({ ...p, [bucket]: { ...p[bucket], [key]: value } }))
  }, [])

  const completeChapter = useCallback((id: string) => {
    setProgress((p) =>
      p.chaptersCompleted.includes(id)
        ? p
        : { ...p, chaptersCompleted: [...p.chaptersCompleted, id] },
    )
  }, [])

  const viewConcept = useCallback((id: string) => {
    setProgress((p) =>
      p.conceptsViewed.includes(id)
        ? p
        : { ...p, conceptsViewed: [...p.conceptsViewed, id] },
    )
  }, [])

  const setMotion = useCallback((on: boolean) => {
    setProgress((p) => ({ ...p, settings: { ...p.settings, motion: on } }))
  }, [])

  const resetAll = useCallback(() => {
    setProgress({ ...EMPTY, settings: { motion: true } })
  }, [])

  const value = useMemo(
    () => ({ progress, record, completeChapter, viewConcept, setMotion, resetAll }),
    [progress, record, completeChapter, viewConcept, setMotion, resetAll],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>')
  return ctx
}

/** True when the OS asks for reduced motion or the student turned it off. */
export function useMotionEnabled(): boolean {
  const { progress } = useProgress()
  const [systemReduced, setSystemReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setSystemReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return progress.settings.motion && !systemReduced
}
