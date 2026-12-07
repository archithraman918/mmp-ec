export type ConceptGroup = 'mind' | 'identity' | 'method'

export interface Concept {
  id: string
  label: string
  /** Shorter form used inside the map, where space is tight. */
  short?: string
  group: ConceptGroup
  definition: string
  example: string
  inTheReading: string
  misconception: string
  related: string[]
  chapter: string
  preset?: string
  x: number
  y: number
}

export const GROUP_META: Record<
  ConceptGroup,
  { label: string; color: string; question: string }
> = {
  mind: {
    label: 'Mind and consciousness',
    color: '#22d3ee',
    question: 'What is a mind, and where does experience happen?',
  },
  identity: {
    label: 'Personal identity',
    color: '#a78bfa',
    question: 'What makes a person at one time the same person at another?',
  },
  method: {
    label: 'Method',
    color: '#94a3b8',
    question: 'How are these arguments actually run?',
  },
}

export const CONCEPTS: Concept[] = [
  /* ---------------- Mind and consciousness ---------------- */
  {
    id: 'mind-body-problem',
    label: 'Mind–body problem',
    group: 'mind',
    definition:
      'The question of how mental states — thoughts, experiences, intentions — relate to physical states of a body and nervous system.',
    example:
      'You decide to lift your arm and it rises. Something mental appears to produce something physical. Explaining how that works, without either reducing one to the other or leaving them mysteriously parallel, is the problem.',
    inTheReading:
      'Dennett sets the problem up physically rather than abstractly. By separating brain from body with a radio link he forces the question of which physical thing the mind is tied to.',
    misconception:
      'That the problem is solved by saying “the mind is just the brain”. That identifies the mind with a physical object but does not yet explain experience, and the essay is built to show how much is still unsettled once you grant physicalism.',
    related: ['physicalism', 'consciousness', 'functionalism'],
    chapter: 'extraction',
    preset: 'extracted',
    x: 252,
    y: 86,
  },
  {
    id: 'physicalism',
    label: 'Physicalism',
    group: 'mind',
    definition:
      'The view that everything, including mental life, is ultimately physical — there is no additional non-physical substance or soul.',
    example:
      'A physicalist holds that your memory of breakfast is realised in physical structures in your nervous system, not stored in an immaterial mind.',
    inTheReading:
      'Dennett describes himself as “a philosopher of firm physicalist conviction” and believes his thoughts are tokened somewhere in Yorick. His inability to mean “here in the vat” is a problem precisely because he is a physicalist.',
    misconception:
      'That physicalism settles where a person is. Dennett’s joke about proving “the immateriality of the soul based upon physicalist principles” is meant to show that a physicalist still owes an account of personal location.',
    related: ['mind-body-problem', 'personal-location', 'functionalism'],
    chapter: 'here',
    preset: 'extracted',
    x: 104,
    y: 178,
  },
  {
    id: 'consciousness',
    label: 'Consciousness',
    group: 'mind',
    definition:
      'The fact that there is something it is like to be a given subject — that experiences are undergone from a point of view, not merely processed.',
    example:
      'A thermostat registers temperature. You feel cold. The difference between registering and feeling is what the term is pointing at.',
    inTheReading:
      'Dennett stays conscious throughout: buried under Tulsa, disembodied in Houston, and — in the final twist — trapped as a passenger with no control of the body.',
    misconception:
      'That consciousness and personal identity are the same question. Whether there is experience going on is one question; whether that experience belongs to the same person as yesterday’s is another.',
    related: ['point-of-view', 'disembodiment', 'personal-identity', 'agency'],
    chapter: 'disconnection',
    preset: 'disembodied',
    x: 392,
    y: 164,
  },
  {
    id: 'point-of-view',
    label: 'Point of view',
    group: 'mind',
    definition:
      'The perspective from which a subject experiences the world — where the world seems to be presented from.',
    example:
      'A technician operating a remote manipulator arm feels the weight of the container in metal fingers and, with effort, can shift the felt perspective in or out of the isolation chamber.',
    inTheReading:
      'Dennett offers the Cinerama viewer and the remote-manipulator workers as cases where point of view shifts without anyone actually moving, then uses them to argue that point of view is not a reliable guide to where a person is.',
    misconception:
      'That your point of view is fixed by your beliefs about where you are. Dennett’s examples are specifically cases where people are not fooled and the shift happens anyway.',
    related: ['indexical-thought', 'personal-location', 'consciousness'],
    chapter: 'here',
    preset: 'extracted',
    x: 214,
    y: 258,
  },
  {
    id: 'indexical-thought',
    label: 'Indexical thought',
    group: 'mind',
    definition:
      'A thought whose content depends on who is thinking it, when, and where — thoughts expressed with words like “I”, “here” and “now”.',
    example:
      '“It is raining here” says something different in Houston than in Tulsa, even though the sentence is identical.',
    inTheReading:
      'Dennett can throw “there” anywhere from Jupiter to a freckle on his arm, but cannot make “here in the vat” mean anything. The alarming discovery is not the failure but the uncertainty: he cannot be sure where he means when he thinks “here”.',
    misconception:
      'That you are automatically infallible about what your own “here” refers to. The essay treats that assumed infallibility as something it might have to give up.',
    related: ['point-of-view', 'personal-location', 'physicalism'],
    chapter: 'here',
    preset: 'extracted',
    x: 112,
    y: 344,
  },
  {
    id: 'personal-location',
    label: 'Personal location',
    group: 'mind',
    definition:
      'The question of where a person is, as distinct from where that person’s parts are or where their experience seems centred.',
    example:
      'Robbing a bank in California while your brain sits in Texas: which state gets to prosecute, and which one could actually imprison you?',
    inTheReading:
      'Dennett tests three answers — go with the body, go with the brain, go with the point of view — and lands on “in two places at once”, only to find that the true answer has made the question uninteresting.',
    misconception:
      'That “where am I?” must have exactly one answer. Dennett’s conclusion is that the question fragments into several different questions, each with its own answer.',
    related: ['point-of-view', 'indexical-thought', 'disembodiment', 'personal-identity'],
    chapter: 'here',
    preset: 'extracted',
    x: 240,
    y: 428,
  },
  {
    id: 'disembodiment',
    label: 'Disembodiment',
    group: 'mind',
    definition:
      'A mind continuing to operate with no functioning sensory or motor connection to any body.',
    example:
      'Yorick in the vat after the last radio link fails: still thinking, still panicking, with no eyes, ears or hands anywhere in the system.',
    inTheReading:
      'Dennett notes the panic arrives stripped of its usual bodily feel — no adrenalin, no pounding heart — and that a phantom sensation in his bowels briefly tricks him into hoping he is being reconnected.',
    misconception:
      'That losing the body ends consciousness. In the essay it does not; what it ends is the point of view on the world and all capacity to act.',
    related: ['consciousness', 'personal-location', 'agency'],
    chapter: 'disconnection',
    preset: 'disembodied',
    x: 390,
    y: 338,
  },
  {
    id: 'functionalism',
    label: 'Functionalism',
    group: 'mind',
    definition:
      'The view that what makes a state a mental state is the causal role it plays — what inputs produce it and what outputs and further states it produces — rather than what it is made of.',
    example:
      'What makes something a carburettor is what it does in an engine, not whether it is machined from aluminium or brass. Functionalism says beliefs and pains are like that.',
    inTheReading:
      'Hubert is a functionalist thought experiment in hardware. Dennett is careful about what the parallel run establishes: identical outputs over weeks gave “greatly encouraging” empirical support, not proof that the functional structure was copied.',
    misconception:
      'That functionalism is itself a theory of personal identity. It is a theory about what mental states are. It tells you a duplicate could have the same mental state types; it does not by itself tell you the duplicate is the same person.',
    related: ['multiple-realizability', 'functional-equivalence', 'mind-body-problem', 'physicalism'],
    chapter: 'hubert',
    preset: 'hubert-parallel',
    x: 150,
    y: 512,
  },
  {
    id: 'multiple-realizability',
    label: 'Multiple realizability',
    group: 'mind',
    definition:
      'The claim that one and the same type of mental state can be implemented in physically very different systems.',
    example:
      'If pain is a functional role, then an octopus nervous system, a human one, and in principle a silicon one could all realise it, despite sharing almost no physical structure.',
    inTheReading:
      'Neurons in a vat and a program in a computer both run Dennett’s mind well enough that switching between them mid-sentence produces nothing but a click.',
    misconception:
      'That multiple realizability has been demonstrated by the essay. It is an assumption the thought experiment grants in order to see what follows, not a result the story proves.',
    related: ['functionalism', 'functional-equivalence', 'brain-continuity'],
    chapter: 'hubert',
    preset: 'hubert-parallel',
    x: 318,
    y: 578,
  },

  /* ---------------- Personal identity ---------------- */
  {
    id: 'personal-identity',
    label: 'Personal identity',
    group: 'identity',
    definition:
      'The question of what makes a person at one time numerically the same person as someone at another time.',
    example:
      'You are the same person as the child in your first-grade photograph, despite sharing almost no matter and few memories with them. Something makes that true.',
    inTheReading:
      'Every component Dennett can name — Yorick, Hamlet, Fortinbras, Hubert — turns out to be separable from him, which is why he keeps the name “Dennett” for something none of them is.',
    misconception:
      'That identity is about how similar two things are. Identity is about being one and the same thing, which is why a perfect duplicate is still a problem rather than a solution.',
    related: ['numerical-vs-qualitative', 'bodily-continuity', 'brain-continuity', 'psychological-continuity'],
    chapter: 'characters',
    preset: 'intact',
    x: 760,
    y: 96,
  },
  {
    id: 'numerical-vs-qualitative',
    label: 'Numerical vs qualitative identity',
    short: 'Numerical vs qualitative',
    group: 'identity',
    definition:
      'Numerical identity is being one and the same thing. Qualitative identity is being exactly alike. Two things can be perfectly alike and still be two.',
    example:
      'Two copies of the same edition off the same press are qualitatively identical and numerically distinct. There are two books.',
    inTheReading:
      'Yorick and Hubert produce identical outputs for weeks. That makes them qualitatively alike as processors. It does not make them one processor, and the ending depends on the difference.',
    misconception:
      'Saying “Hubert is identical to Yorick” as though that settled anything. It is true in the qualitative sense and false in the numerical sense, and the whole puzzle lives in that gap.',
    related: ['personal-identity', 'functional-equivalence', 'branching'],
    chapter: 'divergence',
    preset: 'diverged',
    x: 858,
    y: 196,
  },
  {
    id: 'brain-continuity',
    label: 'Brain continuity',
    group: 'identity',
    definition:
      'The criterion that a person goes where their brain goes, because the brain is the physical thing that carries their mental life.',
    example:
      'In a brain-swap case we say the person moved with the brain, which is why philosophers joke that you want to be the donor rather than the recipient.',
    inTheReading:
      'Dennett takes this seriously as option two, but finds it hard to believe while he is standing outside the vat planning lunch, and then finds it strained again once Hubert can run him just as well.',
    misconception:
      'That brain continuity and psychological continuity always agree. Hubert is designed to pull them apart: psychology continues in a thing that is not the brain.',
    related: ['personal-identity', 'psychological-continuity', 'multiple-realizability'],
    chapter: 'hubert',
    preset: 'hubert-parallel',
    x: 624,
    y: 206,
  },
  {
    id: 'bodily-continuity',
    label: 'Bodily continuity',
    group: 'identity',
    definition:
      'The criterion that a person persists as long as their living body persists.',
    example:
      'Ordinary life runs on this assumption. We identify people by face and body, and courts rely on it constantly.',
    inTheReading:
      'Refuted early and cheaply. Dennett notes the familiar brain-transplant cases, and then lives through the stronger version himself: Hamlet dies under Tulsa and Dennett carries on in Fortinbras.',
    misconception:
      'That rejecting bodily continuity means the body is irrelevant. The essay keeps the body central to point of view, agency and the texture of experience — just not to identity.',
    related: ['personal-identity', 'psychological-continuity', 'agency'],
    chapter: 'fortinbras',
    preset: 'fortinbras',
    x: 790,
    y: 282,
  },
  {
    id: 'psychological-continuity',
    label: 'Psychological continuity',
    group: 'identity',
    definition:
      'The criterion that a person persists through overlapping chains of memory, personality, belief and intention.',
    example:
      'You count as the same person as yesterday because today’s mental life connects to yesterday’s by memory and continuing character, not because your atoms stayed put.',
    inTheReading:
      'Dennett wakes in Fortinbras with his memories and character intact and reports that the person survived. He compares it to extensive plastic surgery, where nobody contests survival.',
    misconception:
      'That psychological continuity can only run through one line at a time. Hubert shows it can run through two at once, which is exactly what makes the branching problem bite.',
    related: ['personal-identity', 'bodily-continuity', 'brain-continuity', 'branching'],
    chapter: 'fortinbras',
    preset: 'fortinbras',
    x: 648,
    y: 376,
  },
  {
    id: 'functional-equivalence',
    label: 'Functional equivalence',
    group: 'identity',
    definition:
      'Two systems are functionally equivalent when they produce the same outputs from the same inputs and move through the same internal states.',
    example:
      'Two chess engines that make identical moves in every position are functionally equivalent at the level of play, whatever their internal code.',
    inTheReading:
      'Yorick and Hubert are run side by side on identical input and their outputs match, signal for signal, over days and weeks. Dennett can switch mid-utterance and finish the sentence without a hitch.',
    misconception:
      'That matching behaviour establishes that both systems are conscious, or that they are the same person. Dennett explicitly declines to draw that conclusion from the parallel run.',
    related: ['functionalism', 'numerical-vs-qualitative', 'multiple-realizability'],
    chapter: 'hubert',
    preset: 'hubert-parallel',
    x: 854,
    y: 452,
  },
  {
    id: 'branching',
    label: 'Branching and fission',
    group: 'identity',
    definition:
      'A case in which one person appears to become two equally good candidates for being that person, so that no answer to “which one is really them?” looks principled.',
    example:
      'If a spare processor were wired to a second body, there would be two people with the same memories, the same claim to the name, and the same evidence for being the original.',
    inTheReading:
      'Dennett considers it as a worry, not an event. He tries causal priority and then squatter’s rights, finds both merely legalistic, and reports his strongest intuition: that he would survive so long as either brain-body pair stayed intact.',
    misconception:
      'Thinking the second body actually happens in the story. It never does. The essay’s real ending is two minds in one body, which is the opposite problem.',
    related: ['personal-identity', 'numerical-vs-qualitative', 'psychological-continuity'],
    chapter: 'divergence',
    preset: 'two-bodies',
    x: 720,
    y: 518,
  },
  {
    id: 'agency',
    label: 'Agency',
    group: 'identity',
    definition:
      'Being the source of what a body does — having one’s intentions actually issue in action.',
    example:
      'Sleep paralysis: full awareness, full intention to move, and no movement. Experience without agency.',
    inTheReading:
      'The ending turns on it. The non-controlling processor receives every sensation and forms every intention, and none of it reaches the muscles. It describes the state as being carried around in a cage, or possessed.',
    misconception:
      'That whoever is controlling the body is the one who is conscious. In the final scene both are conscious and only one is in charge.',
    related: ['consciousness', 'disembodiment', 'bodily-continuity'],
    chapter: 'divergence',
    preset: 'diverged',
    x: 586,
    y: 566,
  },

  /* ---------------- Method ---------------- */
  {
    id: 'thought-experiment',
    label: 'Thought experiment',
    group: 'method',
    definition:
      'An imagined scenario designed to isolate one variable and pump a clear intuition about it, without any claim that the scenario is technically possible.',
    example:
      'Separating brain from body by radio is not engineering advice. It is a way of holding psychology fixed while moving physical location, so you can see which one your intuitions track.',
    inTheReading:
      'Every stage changes exactly one thing: first location, then connection, then body, then substrate, then synchrony. The essay is a controlled experiment on the reader’s intuitions.',
    misconception:
      'Objecting that the technology is impossible. That is not a defeater — the argument needs the case to be coherent, not buildable.',
    related: ['personal-identity', 'personal-location', 'functionalism'],
    chapter: 'characters',
    preset: 'intact',
    x: 510,
    y: 690,
  },
]

export const CONCEPTS_BY_ID = Object.fromEntries(
  CONCEPTS.map((c) => [c.id, c]),
) as Record<string, Concept>

/** Unique undirected edges derived from `related`. */
export const CONCEPT_EDGES: Array<[string, string]> = (() => {
  const seen = new Set<string>()
  const edges: Array<[string, string]> = []
  for (const c of CONCEPTS) {
    for (const r of c.related) {
      if (!CONCEPTS_BY_ID[r]) continue
      const key = [c.id, r].sort().join('|')
      if (seen.has(key)) continue
      seen.add(key)
      edges.push([c.id, r])
    }
  }
  return edges
})()
