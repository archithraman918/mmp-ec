import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import {
  deriveSystem,
  INITIAL_STATE,
  PRESETS,
  type Channel,
  type SimulationState,
  type SystemReport,
} from './model'

type Action =
  | { type: 'patch'; patch: Partial<SimulationState> }
  | { type: 'preset'; id: string }
  | { type: 'flip' }
  | { type: 'toggleChannel'; channel: Channel }
  | { type: 'reset' }

function normalize(state: SimulationState): SimulationState {
  const hubertAvailable = state.hubertRevealed && state.hubertRunning
  const activeProcessor = hubertAvailable ? state.activeProcessor : 'yorick'
  return {
    ...state,
    activeProcessor,
    sensoryToHubert: hubertAvailable && state.sensoryToHubert,
    secondBodyConnected: hubertAvailable && state.secondBodyConnected,
    secondBodyProcessor:
      hubertAvailable && state.secondBodyConnected
        ? activeProcessor === 'yorick'
          ? 'hubert'
          : 'yorick'
        : null,
  }
}

function reducer(state: SimulationState, action: Action): SimulationState {
  switch (action.type) {
    case 'patch':
      return normalize({ ...state, ...action.patch })
    case 'preset': {
      const preset = PRESETS.find((p) => p.id === action.id)
      return preset ? normalize({ ...preset.state }) : state
    }
    case 'flip':
      if (state.secondBodyConnected) return state
      return normalize({
        ...state,
        activeProcessor: state.activeProcessor === 'yorick' ? 'hubert' : 'yorick',
      })
    case 'toggleChannel':
      return {
        ...state,
        channels: {
          ...state.channels,
          [action.channel]: !state.channels[action.channel],
        },
      }
    case 'reset':
      return { ...INITIAL_STATE }
    default:
      return state
  }
}

interface SimContextValue {
  state: SimulationState
  report: SystemReport
  patch: (patch: Partial<SimulationState>) => void
  applyPreset: (id: string) => void
  flipSwitch: () => void
  toggleChannel: (channel: Channel) => void
  reset: () => void
}

const SimContext = createContext<SimContextValue | null>(null)

export function SimProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE)

  const patch = useCallback(
    (p: Partial<SimulationState>) => dispatch({ type: 'patch', patch: p }),
    [],
  )
  const applyPreset = useCallback((id: string) => dispatch({ type: 'preset', id }), [])
  const flipSwitch = useCallback(() => dispatch({ type: 'flip' }), [])
  const toggleChannel = useCallback(
    (channel: Channel) => dispatch({ type: 'toggleChannel', channel }),
    [],
  )
  const reset = useCallback(() => dispatch({ type: 'reset' }), [])

  const report = useMemo(() => deriveSystem(state), [state])

  const value = useMemo(
    () => ({ state, report, patch, applyPreset, flipSwitch, toggleChannel, reset }),
    [state, report, patch, applyPreset, flipSwitch, toggleChannel, reset],
  )

  return <SimContext.Provider value={value}>{children}</SimContext.Provider>
}

export function useSim(): SimContextValue {
  const ctx = useContext(SimContext)
  if (!ctx) throw new Error('useSim must be used inside <SimProvider>')
  return ctx
}
