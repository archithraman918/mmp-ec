export interface ChapterMeta {
  id: string
  number: number
  title: string
  subtitle: string
  /** Concept ids taught here, used by the concept map. */
  concepts: string[]
  /** Laboratory preset that matches this point in the story. */
  preset: string
  minutes: number
  predictionId: string
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'characters',
    number: 1,
    title: 'Meet the Characters',
    subtitle: 'Meet the brain, the bodies, the computer, and the person at the center of the puzzle.',
    concepts: ['personal-identity', 'numerical-vs-qualitative', 'thought-experiment'],
    preset: 'intact',
    minutes: 2,
    predictionId: 'ch1-which-is-dennett',
  },
  {
    id: 'extraction',
    number: 2,
    title: 'The Brain Extraction',
    subtitle: 'The brain moves to a vat. The body stays connected by radio.',
    concepts: ['mind-body-problem', 'physicalism', 'personal-location'],
    preset: 'extracted',
    minutes: 2,
    predictionId: 'ch2-location',
  },
  {
    id: 'here',
    number: 3,
    title: 'Where Is “Here”?',
    subtitle: 'The brain is in the vat, but Dennett’s point of view seems to be with the body.',
    concepts: ['indexical-thought', 'point-of-view', 'personal-location', 'consciousness'],
    preset: 'extracted',
    minutes: 3,
    predictionId: 'ch3-indexical',
  },
  {
    id: 'disconnection',
    number: 4,
    title: 'The Links Fail',
    subtitle: 'Hearing, speech, movement, and vision disappear one at a time.',
    concepts: ['disembodiment', 'point-of-view', 'consciousness', 'agency'],
    preset: 'tulsa-failing',
    minutes: 3,
    predictionId: 'ch4-relocation',
  },
  {
    id: 'fortinbras',
    number: 5,
    title: 'A New Body',
    subtitle: 'The same brain and memories are connected to a different body.',
    concepts: ['bodily-continuity', 'psychological-continuity', 'personal-identity'],
    preset: 'fortinbras',
    minutes: 2,
    predictionId: 'ch5-new-body',
  },
  {
    id: 'hubert',
    number: 6,
    title: 'Meet Hubert',
    subtitle: 'A computer copy has been processing the same input as Yorick.',
    concepts: [
      'functionalism',
      'multiple-realizability',
      'functional-equivalence',
      'brain-continuity',
    ],
    preset: 'hubert-parallel',
    minutes: 3,
    predictionId: 'ch6-hubert-built',
  },
  {
    id: 'divergence',
    number: 7,
    title: 'Divergence',
    subtitle: 'The processors begin to want different things, but only one controls the body.',
    concepts: ['agency', 'branching', 'consciousness', 'numerical-vs-qualitative'],
    preset: 'diverged',
    minutes: 3,
    predictionId: 'ch7-who',
  },
]

export const CHAPTERS_BY_ID = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c]),
) as Record<string, ChapterMeta>
