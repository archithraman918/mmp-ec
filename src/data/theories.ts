export interface Scenario {
  id: string
  label: string
  description: string
  /** Laboratory preset that sets the system up this way. */
  preset: string
  hypothetical?: boolean
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'extraction',
    label: 'Brain extraction',
    description:
      'Yorick is lifted out of Hamlet and placed in a Houston vat. Every severed nerve is replaced by a pair of radio transceivers. Dennett walks around Houston feeling entirely normal.',
    preset: 'extracted',
  },
  {
    id: 'disembodiment',
    label: 'Total disconnection',
    description:
      'A mile under Tulsa the links fail one by one until none is left. Hamlet is alive and unreachable; Yorick is awake in the vat with no body at all.',
    preset: 'disembodied',
  },
  {
    id: 'new-body',
    label: 'Replacement body',
    description:
      'After roughly a year of sleep, Yorick is connected to Fortinbras — a different body with an unfamiliar face. Memories and personality carry over intact.',
    preset: 'fortinbras',
  },
  {
    id: 'duplicate',
    label: 'Computational duplicate',
    description:
      'Hubert, a program duplicating the brain’s processing structure and speed, has been running in parallel since before the first operation. The master switch hands it control of Fortinbras mid-sentence.',
    preset: 'hubert-parallel',
  },
  {
    id: 'two-bodies',
    label: 'Two bodies at once',
    description:
      'The spare processor is detached and wired to a second body. Two people now walk around with the same memories and the same claim to the name.',
    preset: 'two-bodies',
    hypothetical: true,
  },
]

export interface TheoryVerdict {
  /** A short tag for the column header. */
  verdict: 'survives' | 'ends' | 'unclear' | 'silent'
  text: string
}

export interface Theory {
  id: string
  name: string
  color: string
  oneLine: string
  definition: string
  plainEnglish: string
  scenarios: Record<string, TheoryVerdict>
  helps: string[]
  struggles: string[]
  caution?: string
}

export const VERDICT_META: Record<
  TheoryVerdict['verdict'],
  { label: string; color: string }
> = {
  survives: { label: 'Person survives', color: '#34d399' },
  ends: { label: 'Person does not survive', color: '#fb7185' },
  unclear: { label: 'No determinate answer', color: '#fbbf24' },
  silent: { label: 'Theory says nothing here', color: '#94a3b8' },
}

export const THEORIES: Theory[] = [
  {
    id: 'bodily',
    name: 'Bodily continuity',
    color: '#60a5fa',
    oneLine: 'You are your living body.',
    definition:
      'A person persists just in case one and the same living human organism persists. Identity is tracked by the body, not by what the body happens to be thinking.',
    plainEnglish:
      'The common-sense view that courts, families and passport offices run on. Point at the body and you have pointed at the person.',
    scenarios: {
      extraction: {
        verdict: 'survives',
        text: 'Hamlet is still alive and still walking around Houston, so Dennett is still here — and on this view he is in Texas because his body is, with an unusually remote brain.',
      },
      disembodiment: {
        verdict: 'ends',
        text: 'Hamlet is abandoned under Tulsa and eventually returns to dust. On a strict bodily criterion the person ends there, whatever Yorick is still thinking in the vat — which is a very hard result to accept given that Yorick is awake and terrified.',
      },
      'new-body': {
        verdict: 'ends',
        text: 'A different organism means a different person. This is where the theory breaks most visibly: Dennett wakes up with every memory intact and reports that nothing about him was lost.',
      },
      duplicate: {
        verdict: 'silent',
        text: 'The body is unchanged, so a bodily criterion sees nothing happening at all when the master switch is flipped. It cannot even state what the interesting question is.',
      },
      'two-bodies': {
        verdict: 'unclear',
        text: 'Two living bodies, so on this view two people. That answer is tidy, but it gives no way to say which one is the original, and it treats a swap of hardware as more important than an unbroken mental life.',
      },
    },
    helps: [
      'Explains why we normally identify people on sight and why bodies matter morally and legally.',
      'Keeps identity tied to something publicly observable and countable.',
    ],
    struggles: [
      'Dennett’s own brain-transplant point: when brains are swapped we follow the brain, not the body.',
      'Has to say Dennett died under Tulsa even though he goes on to give the lecture we are reading.',
    ],
  },
  {
    id: 'brain',
    name: 'Brain continuity',
    color: '#22d3ee',
    oneLine: 'You go where your brain goes.',
    definition:
      'A person persists just in case the same brain — the physical organ that carries their mental life — persists and continues functioning.',
    plainEnglish:
      'A refinement of the bodily view that locates the person in the one organ that seems to matter. It is why philosophers say you want to be the donor in a brain transplant.',
    scenarios: {
      extraction: {
        verdict: 'survives',
        text: 'Dennett is in the Houston vat, and everything happening in Oklahoma is remote operation. Clean and consistent — but Dennett reports he cannot make himself mean it, which is a cost the theory has to absorb.',
      },
      disembodiment: {
        verdict: 'survives',
        text: 'This is the theory’s best case. Yorick is intact and conscious, so Dennett simply continues, now without a body. It also explains why the perspective shift to the vat suddenly became easy.',
      },
      'new-body': {
        verdict: 'survives',
        text: 'The brain never moved, so nothing of importance happened. The new face in the mirror is a change of clothing, not a change of person.',
      },
      duplicate: {
        verdict: 'unclear',
        text: 'Under a strict reading, Dennett is wherever Yorick is, so flipping to Hubert should move him out of the driver’s seat. But nothing detectable happens — not to him, not to observers — which makes the criterion look like it is tracking something nobody can find.',
      },
      'two-bodies': {
        verdict: 'survives',
        text: 'Dennett follows Yorick and the Hubert-driven person is a duplicate. Dennett himself raises this and rejects it as “a bit legalistic”, noting that if he had run on Hubert for years, squatter’s rights would point the other way.',
      },
    },
    helps: [
      'Handles brain transplants and the disembodiment episode better than any other simple criterion.',
      'Respects the physicalist thought that mental life has to be realised somewhere in particular.',
    ],
    struggles: [
      'Gives an answer in the Hubert case that is in principle undetectable by anyone, including Dennett.',
      'Prioritising the original tissue starts to look arbitrary once an equally good processor exists.',
    ],
  },
  {
    id: 'psychological',
    name: 'Psychological continuity',
    color: '#a78bfa',
    oneLine: 'You are your continuing mental life.',
    definition:
      'A person persists through overlapping chains of memory, personality, intention and belief, whatever physical thing happens to carry them.',
    plainEnglish:
      'The Lockean family of views. What makes you the same person as the child in the photograph is an unbroken chain of mental connections, not an unbroken lump of matter.',
    scenarios: {
      extraction: {
        verdict: 'survives',
        text: 'Nothing in Dennett’s mental life is interrupted — the surgeons explicitly design the operation so that no information is lost. On this view the location question barely registers as a question about identity at all.',
      },
      disembodiment: {
        verdict: 'survives',
        text: 'Memory and personality continue uninterrupted in the vat, so the person continues. Note what this concedes: a person can persist with no point of view on the world and no capacity to act.',
      },
      'new-body': {
        verdict: 'survives',
        text: 'The theory’s strongest case, and the one Dennett endorses in the text. He compares it to extensive plastic surgery and notes that no one contests survival in those cases.',
      },
      duplicate: {
        verdict: 'unclear',
        text: 'Hubert carries the same psychology and the continuity runs through both processors at once. The theory was built assuming continuity comes in a single line, and here it does not.',
      },
      'two-bodies': {
        verdict: 'unclear',
        text: 'The classic fission problem. Both successors are psychologically continuous with the original, both cannot be numerically identical to him, and nothing in the theory breaks the tie.',
      },
    },
    helps: [
      'Explains ordinary survival through total material turnover, growth and ageing.',
      'Gets the Fortinbras case right without strain, and matches what Dennett actually reports.',
    ],
    struggles: [
      'Branching. Identity is a one-to-one relation and psychological continuity is not, so duplication breaks it.',
      'Has to decide whether a person with no body and no possibility of action is still leading a life.',
    ],
  },
  {
    id: 'functionalism',
    name: 'Functionalism',
    color: '#fbbf24',
    oneLine: 'Mental states are defined by what they do, not what they are made of.',
    definition:
      'A state counts as a belief, a pain or an intention in virtue of its causal role — the inputs that produce it and the outputs and further states it produces. Any system organised the right way has it.',
    plainEnglish:
      'Think of a mind as software rather than hardware. If something runs the same program, it has the same mental states, whether it is made of neurons or silicon.',
    scenarios: {
      extraction: {
        verdict: 'silent',
        text: 'Functionalism says the causal organisation is preserved, so the mental states are preserved. It says nothing at all about where the person is, because location is not a functional property.',
      },
      disembodiment: {
        verdict: 'unclear',
        text: 'Inputs and outputs are gone but the internal organisation keeps running. Whether a system with no sensory or motor role left still has the states functionalism defines is a genuinely open problem for the view.',
      },
      'new-body': {
        verdict: 'silent',
        text: 'Swapping bodies swaps the peripherals, not the program. The theory predicts the mental states carry over, which matches the text, but it is not thereby a verdict about the person.',
      },
      duplicate: {
        verdict: 'silent',
        text: 'This is functionalism’s home turf: Hubert realises the same organisation in a different medium, so it has the same mental state types. Notice this still does not say whether Hubert is Dennett.',
      },
      'two-bodies': {
        verdict: 'silent',
        text: 'Two systems with the same functional organisation have the same mental state types. Which of them is the original person is simply not a question functionalism was built to answer.',
      },
    },
    helps: [
      'Explains how the same mind could be realised in a vat, a program, or in principle something stranger.',
      'Makes sense of why switching processors mid-sentence produces no detectable interruption.',
    ],
    struggles: [
      'It is a theory of mental states, not a criterion of personal identity, so it keeps returning “no comment” on the question Dennett is actually asking.',
      'Functional equivalence is a qualitative relation. Two systems can satisfy it and still be two.',
    ],
    caution:
      'Functionalism is the view students most often over-apply after this reading. It is worth saying out loud: showing that a duplicate has the same mental states does not show that the duplicate is the same person, and it does not show that either system is conscious.',
  },
]

export const THEORIES_BY_ID = Object.fromEntries(
  THEORIES.map((t) => [t.id, t]),
) as Record<string, Theory>
