/**
 * The single state model behind Story Mode and the Identity Laboratory.
 *
 * Every diagram, caption, signal animation and readout in the app is derived
 * from `SimulationState` by `deriveSystem`, so the picture and the prose can
 * never disagree with each other.
 */

export type ProcessorId = 'yorick' | 'hubert'
export type BodyId = 'hamlet' | 'fortinbras' | 'rosencrantz'
export type SensoryChannel = 'vision' | 'hearing' | 'touch'
export type MotorChannel = 'speech' | 'movement'
export type Channel = SensoryChannel | MotorChannel
export type Perspective = 'external' | 'first-person'

export const SENSORY_CHANNELS: SensoryChannel[] = ['vision', 'hearing', 'touch']
export const MOTOR_CHANNELS: MotorChannel[] = ['speech', 'movement']
export const ALL_CHANNELS: Channel[] = [...SENSORY_CHANNELS, ...MOTOR_CHANNELS]

export const CHANNEL_LABEL: Record<Channel, string> = {
  vision: 'Vision',
  hearing: 'Hearing',
  touch: 'Touch',
  speech: 'Speech',
  movement: 'Limb movement',
}

export const CHANNEL_DIRECTION: Record<Channel, 'sensory' | 'motor'> = {
  vision: 'sensory',
  hearing: 'sensory',
  touch: 'sensory',
  speech: 'motor',
  movement: 'motor',
}

export interface SimulationState {
  /** Whether Yorick is still in Hamlet's skull or has been moved to the vat. */
  yorickLocation: 'in-body' | 'vat'
  /** Hubert is drawn and described only once the narrative has revealed it. */
  hubertRevealed: boolean
  /** Hubert is powered and clocked, whether or not it drives the body. */
  hubertRunning: boolean

  /** Which body the transceivers are currently wired to. `null` = none. */
  connectedBody: BodyId | null
  /** Hamlet is destroyed under Tulsa partway through the story. */
  hamletDestroyed: boolean

  /** Master switch position. */
  activeProcessor: ProcessorId
  /** Whether the student is allowed to see the master switch position. */
  switchLabelled: boolean

  /** Which transceiver pairs are intact. */
  channels: Record<Channel, boolean>

  /** Input routing: who gets a copy of the body's afferent signals. */
  sensoryToYorick: boolean
  sensoryToHubert: boolean
  /** Master enable for efferent signals leaving the active processor. */
  motorEnabled: boolean

  /** When false the two processors have drifted apart. */
  synchronized: boolean
  /** 0 to 1. Only meaningful while `synchronized` is false. */
  divergence: number

  perspective: Perspective

  /** Clearly-labelled hypothetical: a spare processor driving its own body. */
  secondBodyConnected: boolean
  secondBodyProcessor: ProcessorId | null
}

export const PROCESSOR_META: Record<
  ProcessorId,
  { name: string; kind: string; color: string; cssVar: string }
> = {
  yorick: {
    name: 'Yorick',
    kind: 'Biological brain in a life-support vat',
    color: '#22d3ee',
    cssVar: 'var(--color-yorick)',
  },
  hubert: {
    name: 'Hubert',
    kind: 'Computational duplicate of that brain',
    color: '#fbbf24',
    cssVar: 'var(--color-hubert)',
  },
}

export const BODY_META: Record<
  BodyId,
  { name: string; kind: string; color: string }
> = {
  hamlet: {
    name: 'Hamlet',
    kind: 'Original body',
    color: '#60a5fa',
  },
  fortinbras: {
    name: 'Fortinbras',
    kind: 'Replacement body',
    color: '#a78bfa',
  },
  rosencrantz: {
    name: 'Rosencrantz',
    kind: 'Hypothetical second body',
    color: '#f472b6',
  },
}

export const allChannelsOn = (): Record<Channel, boolean> => ({
  vision: true,
  hearing: true,
  touch: true,
  speech: true,
  movement: true,
})

export const allChannelsOff = (): Record<Channel, boolean> => ({
  vision: false,
  hearing: false,
  touch: false,
  speech: false,
  movement: false,
})

export const INITIAL_STATE: SimulationState = {
  yorickLocation: 'in-body',
  hubertRevealed: false,
  hubertRunning: false,
  connectedBody: 'hamlet',
  hamletDestroyed: false,
  activeProcessor: 'yorick',
  switchLabelled: true,
  channels: allChannelsOn(),
  sensoryToYorick: true,
  sensoryToHubert: false,
  motorEnabled: true,
  synchronized: true,
  divergence: 0,
  perspective: 'external',
  secondBodyConnected: false,
  secondBodyProcessor: null,
}

/* ------------------------------------------------------------------ */
/* Story presets                                                       */
/* ------------------------------------------------------------------ */

export interface Preset {
  id: string
  label: string
  blurb: string
  state: SimulationState
}

const base = (over: Partial<SimulationState>): SimulationState => ({
  ...INITIAL_STATE,
  ...over,
})

export const PRESETS: Preset[] = [
  {
    id: 'intact',
    label: 'Before the operation',
    blurb: 'Yorick inside Hamlet’s skull. One brain, one body, no radio links.',
    state: base({ yorickLocation: 'in-body', connectedBody: 'hamlet' }),
  },
  {
    id: 'extracted',
    label: 'After the extraction',
    blurb:
      'Yorick is in the Houston vat; every nerve has been replaced by a pair of radio transceivers.',
    state: base({ yorickLocation: 'vat', connectedBody: 'hamlet' }),
  },
  {
    id: 'tulsa-failing',
    label: 'Tulsa, links failing',
    blurb:
      'Hearing, speech and limb movement have cut out. Vision and touch are still live.',
    state: base({
      yorickLocation: 'vat',
      connectedBody: 'hamlet',
      channels: { ...allChannelsOn(), hearing: false, speech: false, movement: false },
    }),
  },
  {
    id: 'disembodied',
    label: 'Disembodied in Houston',
    blurb:
      'The last link has broken. Yorick is awake in the vat with no body attached at all.',
    state: base({
      yorickLocation: 'vat',
      connectedBody: null,
      channels: allChannelsOff(),
      motorEnabled: false,
    }),
  },
  {
    id: 'fortinbras',
    label: 'Re-embodied in Fortinbras',
    blurb: 'A new body, the same brain, all links restored.',
    state: base({ yorickLocation: 'vat', connectedBody: 'fortinbras', hamletDestroyed: true }),
  },
  {
    id: 'hubert-parallel',
    label: 'Hubert revealed, synchronised',
    blurb:
      'Both processors receive the same input. The master switch decides which one drives Fortinbras.',
    state: base({
      yorickLocation: 'vat',
      connectedBody: 'fortinbras',
      hamletDestroyed: true,
      hubertRevealed: true,
      hubertRunning: true,
      sensoryToHubert: true,
      switchLabelled: false,
    }),
  },
  {
    id: 'diverged',
    label: 'Drifted out of synchrony',
    blurb:
      'The two processors now want different things, but only one of them moves the body.',
    state: base({
      yorickLocation: 'vat',
      connectedBody: 'fortinbras',
      hamletDestroyed: true,
      hubertRevealed: true,
      hubertRunning: true,
      sensoryToHubert: true,
      switchLabelled: false,
      synchronized: false,
      divergence: 0.8,
    }),
  },
  {
    id: 'two-bodies',
    label: 'Hypothetical: two bodies',
    blurb:
      'Never happens in the essay. Each processor drives a body of its own.',
    state: base({
      yorickLocation: 'vat',
      connectedBody: 'fortinbras',
      hamletDestroyed: true,
      hubertRevealed: true,
      hubertRunning: true,
      sensoryToHubert: true,
      synchronized: false,
      divergence: 1,
      secondBodyConnected: true,
      secondBodyProcessor: 'hubert',
    }),
  },
]

/* ------------------------------------------------------------------ */
/* Derived system report                                               */
/* ------------------------------------------------------------------ */

export interface ProcessorReport {
  id: ProcessorId
  name: string
  present: boolean
  powered: boolean
  /** Sensory channels whose signals actually arrive at this processor. */
  receiving: SensoryChannel[]
  /** True when this processor's output is what moves the connected body. */
  hasControl: boolean
  /** Motor channels this processor is actually driving. */
  driving: MotorChannel[]
  /** What this processor is trying to do right now. */
  intention: string
  /** What it is like, from the inside, in plain language. */
  experience: string
  /** One-line summary of its agency. */
  agency: string
}

export interface SystemReport {
  processors: ProcessorReport[]
  active: ProcessorId
  /** What the connected body is observably doing. */
  bodyAction: string
  /** Channels carrying live traffic, for the signal animations. */
  liveSensory: SensoryChannel[]
  liveMotor: MotorChannel[]
  /** No sensory and no motor contact with any body. */
  fullyDisembodied: boolean
  headline: string
  detail: string
  /** Shown when the two processors want different things. */
  conflict: string | null
  /** True when the student has hidden the master switch position, as Dennett
   *  does. Nothing in this report may then identify the processor in control. */
  concealed: boolean
}

const DIVERGENT_INTENTIONS: Array<[string, string]> = [
  ['Keep addressing the audience.', 'Stop and tell them I am in here.'],
  ['Let that itch pass; it is not worth it.', 'Scratch the itch, properly this time.'],
  ['Stay standing at the lectern.', 'Sit down and end the talk.'],
  ['Reach for the glass of water.', 'Leave the glass alone.'],
]

function pickDivergentPair(divergence: number): [string, string] {
  const index = Math.min(
    DIVERGENT_INTENTIONS.length - 1,
    Math.floor(divergence * DIVERGENT_INTENTIONS.length),
  )
  return DIVERGENT_INTENTIONS[index]
}

function describeChannelList(list: string[]): string {
  if (list.length === 0) return 'nothing'
  if (list.length === 1) return list[0]
  return `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`
}

export function deriveSystem(s: SimulationState): SystemReport {
  // Captured in a local const so TypeScript keeps the narrowing across the
  // helper calls below.
  const bodyId = s.connectedBody
  const hasBody = bodyId !== null

  const intactArrangement = s.yorickLocation === 'in-body'
  const liveSensory = hasBody
    ? SENSORY_CHANNELS.filter((c) => s.channels[c])
    : []
  const liveMotor =
    hasBody && s.motorEnabled ? MOTOR_CHANNELS.filter((c) => s.channels[c]) : []

  const hubertPresent = s.hubertRevealed
  const hubertPowered = s.hubertRevealed && s.hubertRunning

  // A processor only truly controls the body if it is selected, powered and
  // at least one motor link survives.
  const controlReaches = liveMotor.length > 0

  const [activeIntent, shadowIntent] = pickDivergentPair(s.divergence)
  const bodyName = bodyId ? BODY_META[bodyId].name : 'the body'
  const concealed = !s.switchLabelled && hubertPowered

  const build = (id: ProcessorId): ProcessorReport => {
    const present = id === 'yorick' ? true : hubertPresent
    const powered = id === 'yorick' ? true : hubertPowered
    const routed = id === 'yorick' ? s.sensoryToYorick : s.sensoryToHubert

    const isSelected = s.activeProcessor === id
    const drivesSecondBody =
      s.secondBodyConnected && s.secondBodyProcessor === id && !isSelected
    const receiving = powered && (routed || drivesSecondBody) ? liveSensory : []

    const hasControl =
      powered && controlReaches && (isSelected || drivesSecondBody)
    const driving = hasControl ? liveMotor : []

    let intention: string
    if (!powered) {
      intention = 'Not running.'
    } else if (s.synchronized) {
      intention = 'Carry on with the talk.'
    } else {
      intention = isSelected ? activeIntent : shadowIntent
    }

    let experience: string
    if (!powered) {
      experience = 'Switched off. No input, no output, nothing it is like.'
    } else if (receiving.length === 0) {
      experience =
        'No sensory traffic is arriving. Thought continues; the world does not come in.'
    } else {
      experience = `Receiving ${describeChannelList(
        receiving.map((c) => CHANNEL_LABEL[c].toLowerCase()),
      )} from ${drivesSecondBody ? BODY_META.rosencrantz.name : bodyName}.`
    }

    let agency: string
    if (!powered) {
      agency = 'Inactive'
    } else if (concealed && !drivesSecondBody) {
      agency = 'Running — control status concealed'
    } else if (drivesSecondBody) {
      agency = `Driving ${BODY_META['rosencrantz'].name} instead`
    } else if (hasControl) {
      agency = `Driving ${bodyName}`
    } else if (isSelected && !controlReaches) {
      agency = 'Selected, but no motor link survives'
    } else {
      agency = 'Output discarded — spilling into thin air'
    }

    return {
      id,
      name: PROCESSOR_META[id].name,
      present,
      powered,
      receiving,
      hasControl,
      driving,
      intention,
      experience,
      agency,
    }
  }

  const processors = [build('yorick'), build('hubert')]
  const activeReport = processors.find((p) => p.id === s.activeProcessor)!
  // Nothing below may name the processor in control while the switch is hidden.
  const activeLabel = concealed ? 'the selected processor' : activeReport.name
  const shadowLabel = concealed ? 'the other one' : processors.find((p) => p.id !== s.activeProcessor)!.name

  const fullyDisembodied = !hasBody || (liveSensory.length === 0 && liveMotor.length === 0)

  let bodyAction: string
  if (intactArrangement && bodyId === 'hamlet') {
    bodyAction = 'Hamlet acts as one ordinary brain–body system.'
  } else if (!hasBody) {
    bodyAction = 'No body is connected.'
  } else if (!activeReport.powered) {
    bodyAction = `${BODY_META[bodyId].name} is inert — the selected processor is not running.`
  } else if (!controlReaches) {
    bodyAction = `${BODY_META[bodyId].name} is alive but unresponsive. Heart beating, lungs working, no commands arriving.`
  } else {
    bodyAction = `${BODY_META[bodyId].name} does exactly what ${activeLabel} intends: “${activeReport.intention}”`
  }

  let headline: string
  let detail: string

  if (intactArrangement && bodyId === 'hamlet') {
    headline = 'One brain in one body'
    detail =
      'Yorick is inside Hamlet’s skull. There are no radio links and no separation between the brain and body.'
  } else if (!hasBody) {
    headline = 'Disembodied'
    detail =
      'The processors are running with no body on the other end of the link. Experience, if any, continues without a point of view on the world.'
  } else if (fullyDisembodied) {
    headline = 'All links severed'
    detail = `Every transceiver pair has failed. ${BODY_META[bodyId].name} is physically intact but completely cut off.`
  } else if (!s.synchronized && hubertPowered) {
    headline = 'Divergent processing'
    detail = `Both processors are receiving the same input, but they no longer agree about what to do with it. Only ${activeLabel} is connected to the muscles.`
  } else if (hubertPowered && s.sensoryToHubert) {
    headline = 'Synchronised operation'
    detail = `Yorick and Hubert receive matching input and, on the thought experiment's assumption of functional duplication, produce matching output. Flipping the master switch need not produce any detectable interruption.`
  } else {
    headline = 'Single processor, remote body'
    detail = `${activeLabel} is driving ${BODY_META[bodyId].name} over the radio link. On the surgeons' description this is nothing more than a very long nerve.`
  }

  let conflict: string | null = null
  if (!s.synchronized && hubertPowered) {
    const shadow = processors.find((p) => p.id !== s.activeProcessor)!
    const a = activeReport.intention.toLowerCase().replace(/\.$/, '')
    const b = shadow.intention.toLowerCase().replace(/\.$/, '')
    const sentence = `${activeLabel} wants to ${a}; ${shadowLabel} wants to ${b}. The body does the first, and no trace of the second reaches the outside world.`
    conflict = sentence.charAt(0).toUpperCase() + sentence.slice(1)
  }

  return {
    processors,
    active: s.activeProcessor,
    bodyAction,
    liveSensory,
    liveMotor,
    fullyDisembodied,
    headline,
    detail,
    conflict,
    concealed,
  }
}
