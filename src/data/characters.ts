export interface CharacterLink {
  to: string
  note: string
}

export interface Character {
  id: string
  name: string
  role: string
  kind: 'processor' | 'body' | 'person'
  color: string
  nameOrigin: string
  summary: string
  significance: string
  appearsIn: string
  links: CharacterLink[]
}

export const CHARACTERS: Character[] = [
  {
    id: 'yorick',
    name: 'Yorick',
    role: 'The original biological brain',
    kind: 'processor',
    color: '#22d3ee',
    nameOrigin:
      'Yorick is the skull in Shakespeare’s Hamlet.',
    summary:
      'Dennett’s biological brain. Surgeons remove it, keep it alive in a vat, and replace every cut nerve with a radio link.',
    significance:
      'Yorick is a natural candidate for Dennett’s location, but Dennett can stand outside the vat and look at it without feeling that he is in the vat.',
    appearsIn: 'Named in the laboratory, just after the operation.',
    links: [
      { to: 'hamlet', note: 'Originally housed inside Hamlet’s skull; later drives it by radio.' },
      { to: 'hubert', note: 'Duplicated, function for function, by Hubert.' },
      { to: 'fortinbras', note: 'Drives Fortinbras after the re-embodiment.' },
    ],
  },
  {
    id: 'hamlet',
    name: 'Hamlet',
    role: 'The original body',
    kind: 'body',
    color: '#60a5fa',
    nameOrigin:
      'Hamlet is the prince who holds Yorick’s skull in Shakespeare’s play.',
    summary:
      'Dennett’s original body. It has an empty skull and communicates with Yorick by radio.',
    significance:
      'Hamlet senses and acts in Oklahoma while the processing happens in Texas. It is lost when the links fail.',
    appearsIn: 'Named in the laboratory; lost under Tulsa in the fourth chapter.',
    links: [
      { to: 'yorick', note: 'Sends sensory signals to Yorick and receives motor commands back.' },
      { to: 'dennett', note: 'Where Dennett seems to be, from the inside, for most of the story.' },
    ],
  },
  {
    id: 'fortinbras',
    name: 'Fortinbras',
    role: 'The replacement body',
    kind: 'body',
    color: '#a78bfa',
    nameOrigin:
      'Fortinbras inherits the kingdom at the end of Shakespeare’s play.',
    summary:
      'The replacement body connected to Yorick after Hamlet is lost.',
    significance:
      'Fortinbras tests whether a person can survive a complete change of body.',
    appearsIn: 'Chapter five, after the year-long sleep.',
    links: [
      { to: 'yorick', note: 'Driven by Yorick after the re-embodiment.' },
      { to: 'hubert', note: 'Can be driven by Hubert instead, via the master switch.' },
    ],
  },
  {
    id: 'hubert',
    name: 'Hubert',
    role: 'The computational duplicate',
    kind: 'processor',
    color: '#fbbf24',
    nameOrigin:
      'Unlike the other component names, Hubert does not come from Shakespeare’s Hamlet.',
    summary:
      'A fictional computer duplicate of Yorick’s processing structure and speed. It receives the same input and produces matching output.',
    significance:
      'Hubert puts pressure on brain continuity because it can control the body with no visible change. The case does not prove that Hubert is conscious or that it is Dennett.',
    appearsIn:
      'Revealed in chapter six, though it was built before the very first operation.',
    links: [
      { to: 'yorick', note: 'Functional duplicate, run in parallel on identical input.' },
      { to: 'fortinbras', note: 'Can take control of Fortinbras through the master switch.' },
    ],
  },
  {
    id: 'dennett',
    name: 'Dennett',
    role: 'The person whose location and identity are in question',
    kind: 'person',
    color: '#e2e8f0',
    nameOrigin:
      'The only name in the cast that is not assigned to a piece of hardware.',
    summary:
      'The person whose location and identity the story asks us to consider.',
    significance:
      'The story does not begin by assuming that Dennett is identical to one particular component.',
    appearsIn: 'Throughout. Deliberately never resolved.',
    links: [
      { to: 'yorick', note: 'Candidate location: where the processing happens.' },
      { to: 'hamlet', note: 'Candidate location: where the point of view seems to be.' },
    ],
  },
]

export const CHARACTERS_BY_ID = Object.fromEntries(
  CHARACTERS.map((c) => [c.id, c]),
) as Record<string, Character>
