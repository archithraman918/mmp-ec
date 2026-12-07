export type QuestionCategory =
  | 'comprehension'
  | 'relationships'
  | 'reasoning'
  | 'application'

export const CATEGORY_META: Record<
  QuestionCategory,
  { label: string; color: string }
> = {
  comprehension: { label: 'What the text says', color: '#38bdf8' },
  relationships: { label: 'How the pieces relate', color: '#22d3ee' },
  reasoning: { label: 'Philosophical reasoning', color: '#a78bfa' },
  application: { label: 'New scenario', color: '#fbbf24' },
}

export interface QuizQuestion {
  id: string
  category: QuestionCategory
  prompt: string
  options: Array<{ id: string; label: string }>
  correctId: string
  /** Why each option is right or wrong. */
  explanations: Record<string, string>
  /** Concept id, used to build the review list. */
  concept: string
}

/* ------------------------------------------------------------------ */
/* Main assessment                                                     */
/* ------------------------------------------------------------------ */

export const QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'comprehension',
    prompt: 'Why is Dennett’s brain removed before he goes to Tulsa?',
    options: [
      { id: 'a', label: 'The tunnel is too narrow for a person with a full skull.' },
      {
        id: 'b',
        label:
          'The warhead emits radiation that damages brain tissue specifically, and no shielding works.',
      },
      { id: 'c', label: 'The Pentagon wanted to test whether a body could work without a brain.' },
      { id: 'd', label: 'Dennett volunteered for the operation out of philosophical curiosity.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'Nothing in the essay turns on the size of the shaft. The constraint is biological, not geometric.',
      b: 'Correct. The radiation is described as harmful to certain brain tissues and harmless to other organs, and no shielding had been found — so the only option was to leave the brain somewhere else.',
      c: 'The body does not work without a brain in the story. It works because the brain is still driving it by radio from Houston.',
      d: 'His curiosity is why the Pentagon approached him, but it is not the reason the brain has to be removed.',
    },
    concept: 'thought-experiment',
  },
  {
    id: 'q2',
    category: 'comprehension',
    prompt: 'When was Hubert built?',
    options: [
      { id: 'a', label: 'During the year Dennett spent asleep, as part of the re-embodiment.' },
      { id: 'b', label: 'After the Tulsa disaster, to give Dennett a backup.' },
      { id: 'c', label: 'Before the first operation, though Dennett is only told about it later.' },
      { id: 'd', label: 'By Dennett himself, years before the Pentagon approached him.' },
    ],
    correctId: 'c',
    explanations: {
      a: 'The re-embodiment happens long after Hubert exists. By then Hubert has already been running in parallel for a considerable time.',
      b: 'Hubert predates the disaster. It was kept running in parallel through the disembodied period rather than created in response to it.',
      c: 'Correct. The team built the duplicate before they ever operated, and ran it alongside Yorick on identical input before clearing Dennett for the mission. The reveal is late in the narrative; the construction is early in the chronology.',
      d: 'Hubert is the project team’s work, and its name is described as obscure to Dennett.',
    },
    concept: 'functional-equivalence',
  },
  {
    id: 'q3',
    category: 'comprehension',
    prompt: 'What actually happens at the very end of the essay?',
    options: [
      {
        id: 'a',
        label:
          'The spare processor is wired into a second body, and two Dennetts walk out of the lecture.',
      },
      {
        id: 'b',
        label:
          'Dennett flips the switch and the other processor, which has been a conscious passenger for two weeks, takes control of the body.',
      },
      { id: 'c', label: 'Yorick dies in the vat and Hubert takes over permanently.' },
      { id: 'd', label: 'Dennett discovers he has been Hubert all along.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'The second body is something Dennett worries about and takes precautions against. It never happens.',
      b: 'Correct. The brains drifted out of synchrony about two weeks earlier, the non-controlling one was trapped as a helpless passenger, and flipping the switch hands it the body mid-lecture.',
      c: 'Neither processor dies. Both are running, which is the whole problem.',
      d: 'Neither speaker knows which processor they are — the switch positions are deliberately unmarked.',
    },
    concept: 'agency',
  },
  {
    id: 'q4',
    category: 'comprehension',
    prompt:
      'What happens to Hamlet, the original body, after the links fail under Tulsa?',
    options: [
      { id: 'a', label: 'It is recovered and repaired, then reconnected to Yorick.' },
      { id: 'b', label: 'It is never recovered and largely returns to dust underground.' },
      { id: 'c', label: 'It continues to function autonomously without a brain.' },
      { id: 'd', label: 'It is given to Hubert to control as a second body.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'Fortinbras is a different body entirely. Hamlet is gone.',
      b: 'Correct. Dennett notes it was never recovered from its underground tomb, with the abandoned machine still looming over the grave.',
      c: 'A body with an empty cranium and dead transceivers is described as being as good as a heart-transplant donor’s: alive but inert.',
      d: 'This never occurs. Hubert only ever drives Fortinbras in the story.',
    },
    concept: 'bodily-continuity',
  },
  {
    id: 'q5',
    category: 'relationships',
    prompt:
      'Which scenario in the essay most directly counts against a bodily-continuity criterion of personal identity?',
    options: [
      { id: 'a', label: 'Yorick being placed in the vat while Hamlet walks around Houston.' },
      { id: 'b', label: 'Dennett waking in Fortinbras with his memories and character intact.' },
      { id: 'c', label: 'The master switch producing nothing but a click.' },
      { id: 'd', label: 'Dennett being unable to think “here in the vat”.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'This is a problem about location rather than persistence: the original body is still alive and still his.',
      b: 'Correct. The original organism is destroyed, a different organism takes its place, and the person reports no loss whatever. A strict bodily criterion has to say Dennett died under Tulsa.',
      c: 'That case bears on brain continuity and functionalism, not on bodily continuity — the body is unchanged throughout.',
      d: 'That is about indexical thought and point of view, not about what makes a person persist.',
    },
    concept: 'bodily-continuity',
  },
  {
    id: 'q6',
    category: 'relationships',
    prompt:
      'Dennett gives his brain, both bodies and the computer duplicate names, but keeps “Dennett” for something else. Why does that matter?',
    options: [
      { id: 'a', label: 'It is a Shakespeare joke with no argumentative role.' },
      {
        id: 'b',
        label:
          'It keeps the person distinct from every component, so that no component can be assumed to be the person by default.',
      },
      { id: 'c', label: 'It shows that Dennett believes in a soul separate from the body.' },
      { id: 'd', label: 'It establishes that Dennett is really the point of view.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'The names are a joke, but the move is load-bearing: naming the parts is what lets him ask which part, if any, he is.',
      b: 'Correct. Once Yorick, Hamlet, Fortinbras and Hubert are all nameable objects, the question “which of these is Dennett?” can be asked honestly, and each candidate answer can be tested and found wanting.',
      c: 'He describes himself as a firm physicalist. His later soul remark is explicitly flagged as a suspicious rush of revelation.',
      d: 'Point of view is one of the three candidate answers he considers and finds problematic, not a conclusion.',
    },
    concept: 'personal-identity',
  },
  {
    id: 'q7',
    category: 'reasoning',
    prompt:
      'Dennett notes that he moved from Tulsa to Houston “at the speed of light” with no increase in mass, and calls this a demonstration of the immateriality of the soul. How should a careful reader take this?',
    options: [
      {
        id: 'a',
        label:
          'As the essay’s conclusion: a physicalist proof that the self is immaterial.',
      },
      {
        id: 'b',
        label:
          'As a flagged over-reach — he introduces it as one of those “rushes of revelation of which we should be suspicious”, and nothing physical actually travelled.',
      },
      { id: 'c', label: 'As evidence that Dennett abandons physicalism midway through.' },
      { id: 'd', label: 'As a straightforward error the essay never acknowledges.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'The essay never settles on this, and the framing signals distrust before the argument is even stated.',
      b: 'Correct. He warns the reader in the same sentence. What changed was which description of his location was apt, not the position of any object — no thing moved from Tulsa to Houston, so the absence of mass transfer is unsurprising.',
      c: 'He stays a physicalist. The joke is that the argument is built from physicalist premises, which is what makes it tempting and suspect at once.',
      d: 'He acknowledges it in the act of making it, and the surrounding paragraphs are about how elation distorted his judgement.',
    },
    concept: 'personal-location',
  },
  {
    id: 'q8',
    category: 'reasoning',
    prompt:
      'Yorick and Hubert produce identical outputs from identical inputs for weeks. What does this establish?',
    options: [
      { id: 'a', label: 'That Hubert and Yorick are numerically the same processor.' },
      { id: 'b', label: 'That Hubert is conscious.' },
      {
        id: 'c',
        label:
          'That there is strong empirical support for their being functionally equivalent — which is a qualitative relation, not numerical identity.',
      },
      { id: 'd', label: 'That personal identity consists in functional equivalence.' },
    ],
    correctId: 'c',
    explanations: {
      a: 'There are plainly two processors; you could unplug one. Matching behaviour is qualitative similarity, not numerical sameness.',
      b: 'Nothing about matching output settles whether there is something it is like to be Hubert. Dennett does not claim it does.',
      c: 'Correct. The text is careful here: the parallel run “did not prove” they had copied the functional structure, but the empirical support was greatly encouraging. Equivalence is a relation between two things.',
      d: 'That would be a substantive theory of identity, and the branching worry later in the essay is precisely an argument that it cannot be right as it stands.',
    },
    concept: 'numerical-vs-qualitative',
  },
  {
    id: 'q9',
    category: 'reasoning',
    prompt:
      'What is the genuinely unsettling discovery in Dennett’s failed attempt to think “here in the vat”?',
    options: [
      { id: 'a', label: 'That he cannot move his brain.' },
      { id: 'b', label: 'That physicalism is false.' },
      {
        id: 'c',
        label:
          'That he cannot be sure where he means when he thinks “here”, which threatens the assumption that we have privileged access to our own thoughts.',
      },
      { id: 'd', label: 'That the vat is uncomfortable to look at.' },
    ],
    correctId: 'c',
    explanations: {
      a: 'The failure is about meaning something, not about moving anything.',
      b: 'He stays a physicalist. The dilemma he states is that either his indexical thoughts are systematically false or a person is not necessarily where their brain is.',
      c: 'Correct. He can aim “there” at Jupiter or at a freckle, but “here in the vat” will not take — and the discovery that he could not be sure whether he had managed it is what he calls so unsettling, because it loosens one of the last bonds of intimacy between a person and their own mental life.',
      d: 'Not the point, though he does find the whole business most puzzling.',
    },
    concept: 'indexical-thought',
  },
  {
    id: 'q10',
    category: 'reasoning',
    prompt:
      'During the disembodied period in Houston, which of the following is true according to the essay?',
    options: [
      { id: 'a', label: 'Dennett is unconscious until he is given a new body.' },
      {
        id: 'b',
        label:
          'Dennett remains conscious, has emotions without their usual bodily feel, and suffers phantom body sensations.',
      },
      { id: 'c', label: 'Dennett has no thoughts, only sensory impressions.' },
      { id: 'd', label: 'Dennett’s consciousness transfers into Hubert automatically.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'He is awake and frightened for what he estimates as minutes or hours before the team sedates him.',
      b: 'Correct. He describes panic and nausea made worse by the absence of their normal phenomenology — no adrenalin tingle, no pounding heart — and a sinking feeling in his bowels that he recognises as the first phantom-body hallucination.',
      c: 'He has thoughts and very few sensory impressions. He even works on how to publish his discovery.',
      d: 'Hubert is running in parallel but nothing is transferred, and Dennett does not know Hubert exists yet.',
    },
    concept: 'disembodiment',
  },
  {
    id: 'q11',
    category: 'reasoning',
    prompt:
      'In the final scene, both processors are receiving the same sensory input, but only one controls the body. What distinction does this dramatise?',
    options: [
      { id: 'a', label: 'The distinction between consciousness and agency.' },
      { id: 'b', label: 'The distinction between memory and perception.' },
      { id: 'c', label: 'The distinction between brain and body.' },
      { id: 'd', label: 'The distinction between physicalism and dualism.' },
    ],
    correctId: 'a',
    explanations: {
      a: 'Correct. The trapped processor sees, hears and intends exactly as much as the other one, and none of it reaches the muscles. Being a subject of experience and being the source of action come apart completely.',
      b: 'Both processors have both memory and perception. Nothing in the scene separates them.',
      c: 'That distinction is established much earlier, in the extraction. By the final scene both candidates are processors and there is only one body.',
      d: 'Nothing in the scene bears on dualism; both processors are physical systems.',
    },
    concept: 'agency',
  },
  {
    id: 'q12',
    category: 'reasoning',
    prompt:
      'Dennett considers two legal-sounding ways to decide which of two successors would be the real him — causal priority and squatter’s rights. What does he conclude?',
    options: [
      { id: 'a', label: 'Causal priority wins: Yorick came first, so Yorick is Dennett.' },
      { id: 'b', label: 'Squatter’s rights win: whichever has been driving the body is Dennett.' },
      {
        id: 'c',
        label:
          'Both are merely legalistic, and his strongest intuition is that he would survive as long as either brain–body pair stayed intact.',
      },
      { id: 'd', label: 'Neither successor would be Dennett; he would cease to exist.' },
    ],
    correctId: 'c',
    explanations: {
      a: 'He raises this and rejects it as too redolent of consanguinity and legal possession to convince at the metaphysical level.',
      b: 'He offers this only as a counterweight, deliberately setting one legal intuition against another to show that neither settles anything.',
      c: 'Correct. He says the question is interesting but not nearly as pressing as another, and reports surviving so long as either couple remains intact — while having mixed feelings about whether he should want both to survive.',
      d: 'He never suggests duplication would be fatal. His objections to having two Dennetts are largely social.',
    },
    concept: 'branching',
  },
  {
    id: 'q13',
    category: 'application',
    prompt:
      'A new case. A patient with locked-in syndrome is fully conscious, understands everything said around them, and has no voluntary muscle control. Which part of Dennett’s essay is this closest to?',
    options: [
      { id: 'a', label: 'Yorick in the vat during the disembodied period.' },
      { id: 'b', label: 'The non-controlling processor in the final scene.' },
      { id: 'c', label: 'Hamlet under Tulsa after the links fail.' },
      { id: 'd', label: 'Dennett staring at his own brain through the glass.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'Close, but not closest: Yorick in the vat has lost sensory input as well. The locked-in patient still perceives.',
      b: 'Correct. Full sensory access, full intention, zero control — exactly the state the trapped processor describes as being carried around in a cage. It is the sharpest real-world analogue of the essay’s ending.',
      c: 'Hamlet is not conscious at all. It is a body with an empty skull and dead transceivers.',
      d: 'That scene is about indexical thought and location, not about loss of control.',
    },
    concept: 'agency',
  },
  {
    id: 'q14',
    category: 'application',
    prompt:
      'A new case. A teleporter scans you, destroys the original, and assembles an exact replica on Mars from local atoms. The replica has all your memories. Someone argues: “Dennett’s essay shows this is survival, because Hubert proves the substrate does not matter.” What is wrong with that argument?',
    options: [
      { id: 'a', label: 'Nothing — that is exactly the essay’s conclusion.' },
      {
        id: 'b',
        label:
          'The Hubert case shows at most that the same mental states can be realised in a different substrate. It does not show that the realiser is the same person, and the essay’s own branching worry is a reason to think it cannot be that simple.',
      },
      { id: 'c', label: 'Teleportation is physically impossible, so the case does not arise.' },
      { id: 'd', label: 'Dennett never discusses duplication, so the essay is irrelevant.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'The essay reaches no such conclusion. It raises the duplication problem and leaves it open.',
      b: 'Correct. Functional duplication is a claim about mental state types; identity is a further question. And as Dennett notices, if a duplicate can be you, nothing stops two duplicates from being you, which identity cannot allow.',
      c: 'Physical impossibility is not a good objection to a thought experiment, and Dennett’s own case is no more buildable than this one.',
      d: 'Duplication is the central concern of the last third of the essay.',
    },
    concept: 'numerical-vs-qualitative',
  },
  {
    id: 'q15',
    category: 'application',
    prompt:
      'A new case. A surgeon offers to move your brain into a younger body. A second surgeon offers to leave your brain alone and give you a perfect computational duplicate running in a younger body, destroying nothing. On the essay’s terms, how do these differ?',
    options: [
      {
        id: 'a',
        label:
          'They are the same offer, because both result in you in a younger body.',
      },
      {
        id: 'b',
        label:
          'The first is the Fortinbras case, where no plausible criterion says you failed to survive. The second creates a second candidate while you still exist, which is a branching problem no criterion handles cleanly.',
      },
      { id: 'c', label: 'The second is clearly survival and the first clearly is not.' },
      { id: 'd', label: 'Neither counts as survival on any view.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'They differ in the one respect that matters most: whether anything else has an equally good claim to being you afterwards.',
      b: 'Correct. A body swap leaves exactly one candidate, and the essay treats that as unproblematic survival. Duplication without destruction leaves two, and Dennett’s discussion of causal priority and squatter’s rights is an admission that nothing principled picks between them.',
      c: 'Reversed. Bodily continuity is the only criterion that balks at the first case, and it is the one the essay refutes earliest.',
      d: 'Psychological and brain continuity both deliver survival in the first case without strain.',
    },
    concept: 'branching',
  },
]

/* ------------------------------------------------------------------ */
/* Pre / post assessment, matched pairs                                */
/* ------------------------------------------------------------------ */

export interface PairedQuestion extends QuizQuestion {
  /** Pre and post questions that test the same thing share a pair id. */
  pair: string
}

export const PRE_TEST: PairedQuestion[] = [
  {
    id: 'pre1',
    pair: 'numerical',
    category: 'reasoning',
    concept: 'numerical-vs-qualitative',
    prompt:
      'Two objects are described as “identical”. In philosophy, what distinction does that word hide?',
    options: [
      { id: 'a', label: 'Nothing; identical means identical.' },
      {
        id: 'b',
        label:
          'Being exactly alike (qualitative) versus being one and the same thing (numerical).',
      },
      { id: 'c', label: 'Being physically identical versus being legally identical.' },
      { id: 'd', label: 'Being the same age versus being the same shape.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'The ambiguity is real and does a lot of work in identity arguments.',
      b: 'Correct. Two mass-produced chairs are qualitatively identical and numerically distinct — there are two of them.',
      c: 'Legal identity is not the relevant distinction here.',
      d: 'These are both kinds of qualitative similarity.',
    },
  },
  {
    id: 'pre2',
    pair: 'bodily',
    category: 'reasoning',
    concept: 'bodily-continuity',
    prompt:
      'If Tom’s brain is moved into Dick’s body, most people judge that the resulting person is Tom. What does that judgement suggest?',
    options: [
      { id: 'a', label: 'That bodily continuity is the criterion of personal identity.' },
      { id: 'b', label: 'That our ordinary intuitions track the brain rather than the body.' },
      { id: 'c', label: 'That brain transplants are impossible.' },
      { id: 'd', label: 'That identity is purely a legal matter.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'Reversed. The judgement counts against a bodily criterion.',
      b: 'Correct. It is why the operation is better described as a body transplant, and why you would rather be the donor.',
      c: 'Possibility is not what the intuition is about.',
      d: 'The judgement is made before any legal question arises.',
    },
  },
  {
    id: 'pre3',
    pair: 'functionalism',
    category: 'reasoning',
    concept: 'functionalism',
    prompt: 'Functionalism is best described as a theory about what?',
    options: [
      { id: 'a', label: 'What makes a person the same person over time.' },
      { id: 'b', label: 'What makes a state a mental state — namely, its causal role.' },
      { id: 'c', label: 'Whether the physical world exists.' },
      { id: 'd', label: 'How brains evolved.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'A common conflation. Functionalism is about mental states, not persistence of persons.',
      b: 'Correct. A state counts as a belief or a pain in virtue of the role it plays between inputs, outputs and other states.',
      c: 'That is a metaphysical question functionalism does not address.',
      d: 'Evolutionary history is not what defines a functional role.',
    },
  },
  {
    id: 'pre4',
    pair: 'agency',
    category: 'reasoning',
    concept: 'agency',
    prompt:
      'Someone is fully awake and aware but cannot move or speak. What does this case separate?',
    options: [
      { id: 'a', label: 'Memory from perception.' },
      { id: 'b', label: 'Being a subject of experience from being the source of action.' },
      { id: 'c', label: 'The brain from the body.' },
      { id: 'd', label: 'Belief from desire.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'Both remain intact in such a case.',
      b: 'Correct. Consciousness and agency come apart: there is experience with no capacity to act.',
      c: 'The brain is still in the body throughout.',
      d: 'Both remain intact.',
    },
  },
  {
    id: 'pre5',
    pair: 'branching',
    category: 'reasoning',
    concept: 'branching',
    prompt:
      'Suppose a process produces two people, each equally psychologically continuous with you. Why is this a problem for psychological-continuity theories?',
    options: [
      { id: 'a', label: 'Because neither of them would have your memories.' },
      {
        id: 'b',
        label:
          'Because identity is a one-to-one relation, and psychological continuity here holds one-to-two.',
      },
      { id: 'c', label: 'Because psychological continuity requires a body.' },
      { id: 'd', label: 'It is not a problem; both would simply be you.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'By hypothesis both have them, which is what creates the trouble.',
      b: 'Correct. One thing cannot be numerically identical to two distinct things, so the criterion over-generates.',
      c: 'Most versions do not require this.',
      d: 'That answer requires giving up a basic logical feature of identity.',
    },
  },
  {
    id: 'pre6',
    pair: 'location',
    category: 'reasoning',
    concept: 'personal-location',
    prompt:
      'A technician operates a robot arm inside a sealed chamber and reports feeling the weight of the objects in its metal fingers. What does this illustrate?',
    options: [
      { id: 'a', label: 'That the technician has literally moved into the chamber.' },
      { id: 'b', label: 'That the technician is hallucinating.' },
      {
        id: 'c',
        label:
          'That point of view can shift without the person being mistaken about where they are.',
      },
      { id: 'd', label: 'That point of view is determined by one’s beliefs.' },
    ],
    correctId: 'c',
    explanations: {
      a: 'Nothing about the technician has moved.',
      b: 'They are not deceived; they know exactly where they are standing.',
      c: 'Correct. The shift is real and the belief is accurate, which is why point of view cannot simply be read off either location or belief.',
      d: 'The case is specifically one where belief and felt perspective diverge.',
    },
  },
]

export const POST_TEST: PairedQuestion[] = [
  {
    id: 'post1',
    pair: 'numerical',
    category: 'reasoning',
    concept: 'numerical-vs-qualitative',
    prompt:
      'Hubert matches Yorick’s output exactly for weeks. Which statement is precisely correct?',
    options: [
      { id: 'a', label: 'Hubert and Yorick are numerically identical.' },
      {
        id: 'b',
        label:
          'Hubert and Yorick are qualitatively alike as processors and numerically distinct.',
      },
      { id: 'c', label: 'Hubert and Yorick are neither qualitatively nor numerically identical.' },
      { id: 'd', label: 'The distinction does not apply to computer programs.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'You could switch one off and leave the other running. There are two.',
      b: 'Correct, and the ending depends on it: two numerically distinct processors, each with its own stream of experience.',
      c: 'They are qualitatively alike by hypothesis — that is what the parallel run established.',
      d: 'It applies to anything you can count.',
    },
  },
  {
    id: 'post2',
    pair: 'bodily',
    category: 'application',
    concept: 'bodily-continuity',
    prompt:
      'Dennett wakes in Fortinbras with an unfamiliar face and all his memories. What does a strict bodily-continuity criterion have to say?',
    options: [
      { id: 'a', label: 'That Dennett survived, since he is clearly still around.' },
      { id: 'b', label: 'That Dennett died under Tulsa and Fortinbras houses someone new.' },
      { id: 'c', label: 'That the question has no answer.' },
      { id: 'd', label: 'That identity transferred along with the memories.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'That is the intuitive answer, but it is not what the criterion delivers.',
      b: 'Correct, and the implausibility of that verdict is exactly why the essay treats the case as decisive against the criterion.',
      c: 'The criterion gives a determinate answer here. The problem is that the answer is hard to believe.',
      d: 'Memory transfer is what a psychological criterion appeals to, not a bodily one.',
    },
  },
  {
    id: 'post3',
    pair: 'functionalism',
    category: 'reasoning',
    concept: 'functionalism',
    prompt:
      'A student says: “Hubert proves functionalism, and functionalism tells us Hubert is Dennett.” What is the error?',
    options: [
      { id: 'a', label: 'Functionalism is false, so nothing follows.' },
      {
        id: 'b',
        label:
          'Functionalism concerns the nature of mental states, not criteria of personal identity, so it cannot deliver that conclusion.',
      },
      { id: 'c', label: 'Hubert is not really a computer.' },
      { id: 'd', label: 'There is no error; the inference is valid.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'The essay neither proves nor refutes functionalism, and the error is in the second step regardless.',
      b: 'Correct. Even granting that Hubert has the same mental state types, the question of whether Hubert is the same person is a separate one the theory does not address.',
      c: 'Hubert is a program duplicating the brain’s processing structure and speed.',
      d: 'The inference skips from sameness of state type to sameness of person.',
    },
  },
  {
    id: 'post4',
    pair: 'agency',
    category: 'application',
    concept: 'agency',
    prompt:
      'In the closing scene, what is true of the processor that was not in control for the previous two weeks?',
    options: [
      { id: 'a', label: 'It was unconscious and has just woken up.' },
      { id: 'b', label: 'It was receiving all sensory input and forming intentions, with no way to act or signal.' },
      { id: 'c', label: 'It was asleep but dreaming.' },
      { id: 'd', label: 'It had been disconnected from the body entirely.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'It describes two weeks of exhausting, fully aware helplessness.',
      b: 'Correct. It saw, heard, was kept awake by the other’s tossing and turning, and had its itches scratched wrong — all without any ability to act or communicate.',
      c: 'It was awake and specifically complains about being kept awake.',
      d: 'It was receiving input the whole time, which is precisely why the situation was unbearable.',
    },
  },
  {
    id: 'post5',
    pair: 'branching',
    category: 'comprehension',
    concept: 'branching',
    prompt:
      'What is Dennett’s actual position on what would happen if the spare processor were wired to a second body?',
    options: [
      { id: 'a', label: 'He proves that the Yorick-driven person would be the real Dennett.' },
      {
        id: 'b',
        label:
          'He finds causal priority and squatter’s rights both unconvincing, and reports an intuition that he would survive as long as either pair stayed intact.',
      },
      { id: 'c', label: 'He argues that both would be entirely new people.' },
      { id: 'd', label: 'He describes it as something that already happened to him.' },
    ],
    correctId: 'b',
    explanations: {
      a: 'He explicitly calls that answer too legalistic to settle anything metaphysical.',
      b: 'Correct, and he adds that he has mixed feelings about whether he should want both to survive — his objections to two Dennetts being largely social.',
      c: 'He never suggests the original would be destroyed.',
      d: 'It never happens. He takes elaborate precautions specifically to prevent it.',
    },
  },
  {
    id: 'post6',
    pair: 'location',
    category: 'reasoning',
    concept: 'personal-location',
    prompt:
      'After reflection on the helicopter, what answer to “where am I?” does Dennett settle on, and what does he conclude about it?',
    options: [
      { id: 'a', label: 'He is in the vat, and this settles the matter.' },
      { id: 'b', label: 'He is in his body, and the brain is irrelevant.' },
      {
        id: 'c',
        label:
          'He is in two places at once — and finds that the more obviously true this answer became, the less important the question seemed.',
      },
      { id: 'd', label: 'He is nowhere at all.' },
    ],
    correctId: 'c',
    explanations: {
      a: 'He never manages to believe this while his body is up and walking around.',
      b: 'He rejects a purely bodily answer early on.',
      c: 'Correct. He compares it to standing with one foot in Connecticut and the other in Rhode Island, calls himself a scattered individual, and notes this as a sad but not unprecedented fate for a philosophical question.',
      d: 'He considers whether the thought has spatial coordinates at all, but does not land here.',
    },
  },
]

/* ------------------------------------------------------------------ */

export interface ReflectionPrompt {
  id: string
  prompt: string
}

export const REFLECTIONS: ReflectionPrompt[] = [
  {
    id: 'ref-location',
    prompt:
      'Before the final twist, where did you think Dennett was — with Yorick, with the body, or somewhere the question does not really fit? Give the strongest reason for your answer, and then the strongest objection to it.',
  },
  {
    id: 'ref-switch',
    prompt:
      'Dennett carries the master switch and flips it every few months without knowing which way it goes. Would you flip it? Say what you think is at stake in the flip, and whether anything about you would change.',
  },
  {
    id: 'ref-criterion',
    prompt:
      'After working through the laboratory, which criterion of personal identity do you find least bad, and what case would you have to explain away in order to keep it?',
  },
]
