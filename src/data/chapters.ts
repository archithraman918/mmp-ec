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
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'characters',
    number: 1,
    title: 'Meet the Characters',
    subtitle: 'Four nameable things and one person who is none of them.',
    concepts: ['personal-identity', 'numerical-vs-qualitative', 'thought-experiment'],
    preset: 'intact',
    minutes: 2,
  },
  {
    id: 'extraction',
    number: 2,
    title: 'The Brain Extraction',
    subtitle: 'Yorick goes into the vat. Every nerve becomes a radio link.',
    concepts: ['mind-body-problem', 'physicalism', 'personal-location'],
    preset: 'extracted',
    minutes: 2,
  },
  {
    id: 'here',
    number: 3,
    title: 'Where Is “Here”?',
    subtitle: 'Dennett tries to think himself into the vat, and cannot.',
    concepts: ['indexical-thought', 'point-of-view', 'personal-location', 'consciousness'],
    preset: 'extracted',
    minutes: 3,
  },
  {
    id: 'disconnection',
    number: 4,
    title: 'The Oklahoma Incident',
    subtitle: 'The links fail one at a time, and then all at once.',
    concepts: ['disembodiment', 'point-of-view', 'consciousness', 'agency'],
    preset: 'tulsa-failing',
    minutes: 3,
  },
  {
    id: 'fortinbras',
    number: 5,
    title: 'A New Body',
    subtitle: 'Same brain, same memories, unfamiliar face in the mirror.',
    concepts: ['bodily-continuity', 'psychological-continuity', 'personal-identity'],
    preset: 'fortinbras',
    minutes: 2,
  },
  {
    id: 'hubert',
    number: 6,
    title: 'The Hubert Revelation',
    subtitle: 'A spare brain that was running the whole time.',
    concepts: [
      'functionalism',
      'multiple-realizability',
      'functional-equivalence',
      'brain-continuity',
    ],
    preset: 'hubert-parallel',
    minutes: 3,
  },
  {
    id: 'divergence',
    number: 7,
    title: 'Divergence',
    subtitle: 'Two streams of experience, one set of hands.',
    concepts: ['agency', 'branching', 'consciousness', 'numerical-vs-qualitative'],
    preset: 'diverged',
    minutes: 3,
  },
]

export const CHAPTERS_BY_ID = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c]),
) as Record<string, ChapterMeta>
