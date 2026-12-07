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
      'The jester’s skull Hamlet holds in the graveyard scene. Dennett names his brain after a skull he can stand and look at.',
    summary:
      'Dennett’s own brain, surgically removed and kept alive in a life-support vat at the Manned Spacecraft Center in Houston. Every nerve that was cut is replaced by a pair of miniature radio transceivers, one on the brain and one on the nerve stump, so no connection is lost — only stretched.',
    significance:
      'Yorick is the obvious candidate for “where Dennett really is”, and the essay spends most of its length showing why that answer is harder to defend than it looks. Dennett can stand outside the vat and stare at Yorick without feeling that he is looking at himself.',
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
      'The prince who holds the skull. Dennett’s body is the thing that carries the relationship to Yorick around.',
    summary:
      'Dennett’s original body, walking around with an empty cranium and two small antennae poking through titanium ports in the skull. It is sent down a radioactive shaft under Tulsa, Oklahoma to retrieve a stranded warhead.',
    significance:
      'Hamlet is what makes the location question vivid: Dennett can see, hear and act in Oklahoma while the processing happens in Texas. When the links fail, Hamlet is left alive but completely cut off, and is never recovered.',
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
      'The outsider who inherits the kingdom at the end of the play. A body Dennett inherits rather than grew.',
    summary:
      'A new body supplied after Hamlet is lost. Dennett wakes from roughly a year of sleep to an unfamiliar bearded face in the mirror, and the project director will not say where the body came from. The antennae are still there: Yorick is still in the vat.',
    significance:
      'Fortinbras tests whether bodily continuity matters. Dennett reports that the person survived the swap intact and that even the novelty of the new body wore off completely. This is the essay’s cleanest counterexample to a purely bodily criterion of identity.',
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
      'Dennett says the name is “obscure” to him. It is not a Shakespeare character, which quietly marks Hubert as the one thing in the system that is not part of the original cast.',
    summary:
      'A computer program built before the first operation that reproduces both the complete information-processing structure and the computational speed of Dennett’s brain. It was fed exactly the same input as Yorick for weeks, and its output matched, signal for signal.',
    significance:
      'Hubert makes the identity question unavoidable. If a duplicate can take over mid-sentence with nothing but a click, then whatever makes Dennett who he is cannot be the particular lump of tissue in the vat. Dennett is careful to note that matching outputs do not by themselves prove the functional structure was copied — only that the empirical support is “greatly encouraging”.',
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
      'Not a component. Yorick, Hamlet, Fortinbras and Hubert are all things you could put in a crate and ship. Dennett is the person those things are supposed to add up to, and the whole essay is an attempt to find out where and what that is.',
    significance:
      'Keeping Dennett distinct from every nameable part is the essay’s central move. Each proposed answer — the body, the brain, the point of view — turns out to be either refutable or true in a way that drains the question of interest.',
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
