import { Link } from 'react-router-dom'
import { Callout, Panel, Pill, SectionHeading } from '../components/ui/primitives'
import { CHAPTERS } from '../data/chapters'
import { QUIZ } from '../data/assessment'

const OBJECTIVES = [
  'Distinguish three questions the essay deliberately runs together: where a person’s parts are, where their point of view is centred, and where the person is.',
  'State the four main criteria of personal identity and name a case from the essay that counts decisively against each one.',
  'Separate numerical identity from qualitative similarity, and explain why a perfect duplicate is a problem for identity rather than a solution.',
  'Explain what functionalism is a theory of, and why it does not by itself answer the question Dennett is asking.',
  'Distinguish consciousness from agency using the essay’s closing scene.',
  'Say precisely what the parallel run of Yorick and Hubert does and does not establish.',
]

const DEMO = [
  {
    minutes: '0–2',
    title: 'Set the scene and take a vote',
    body: 'Open Story Mode chapter one on the projector. Introduce the four named components and insist on the distinction between them and the person. Put the chapter-one question to the room by show of hands: brain, body, both, or none of them. Write the tally on the board — you will come back to it.',
    link: '/story/characters',
  },
  {
    minutes: '2–5',
    title: 'Extraction and the “here” problem',
    body: 'Run the extraction animation in chapter two, then go to chapter three and work the “aim a thought” exercise live. Students call out targets; you click them. Save “here in the vat” for last and let the failure land before you explain it. This is the moment most of the room first feels the problem rather than just reading about it.',
    link: '/story/here',
  },
  {
    minutes: '5–9',
    title: 'Oklahoma, live',
    body: 'Chapter four. Cut the links one at a time and let the first-person view degrade on screen. Pause after vision fails and ask where Dennett is. Then cut the last link and ask again. The visible fact that nothing moved, while every intuition says he relocated, does the teaching for you.',
    link: '/story/disconnection',
  },
  {
    minutes: '9–12',
    title: 'Hubert and the master switch',
    body: 'Chapter six. Run the sentence demonstration and flip the switch mid-utterance so the class sees the sentence survive the change of processor. Then turn on “conceal which processor is selected” and challenge the room to find any evidence on screen of which one is driving. They cannot. Neither can Dennett.',
    link: '/story/hubert',
  },
  {
    minutes: '12–15',
    title: 'The ending, and re-vote',
    body: 'Chapter seven. Pull the divergence slider up and show the two streams. Reveal the ending. Then put the original question to the room again and compare with your tally from minute two. Ask the students who changed their answer to name the specific case that moved them — that is where the discussion starts.',
    link: '/story/divergence',
  },
]

const MISCONCEPTIONS = [
  {
    wrong: 'The essay ends with two Dennetts walking around in two bodies.',
    right:
      'It ends with two minds sharing one body. The second body is a worry he takes precautions against, and it never happens. This is by far the most common error in student summaries.',
  },
  {
    wrong: 'Hubert was built after the Tulsa accident, as a backup.',
    right:
      'Hubert was built before the first operation and run in parallel with Yorick before Dennett was cleared for the mission. The reveal is late; the construction is early.',
  },
  {
    wrong: 'Functionalism tells us that Hubert is Dennett.',
    right:
      'Functionalism is a theory about what makes a state a mental state. Even granting that Hubert has all the same mental state types, whether Hubert is the same person is a separate question the theory does not address.',
  },
  {
    wrong: 'Dennett proves that the self is immaterial, or that it is located in the brain.',
    right:
      'He flags the immateriality argument in the same sentence he makes it, as a rush of revelation to be suspicious of. And he never manages to believe the brain answer while his body is walking around. The essay reaches no verdict.',
  },
  {
    wrong: 'Matching outputs show that Hubert is conscious.',
    right:
      'The text is explicit that the parallel run did not prove the functional structure had been copied, only that the empirical support was encouraging. Nothing about consciousness follows from behavioural match.',
  },
  {
    wrong: 'Being disconnected from a body ends consciousness.',
    right:
      'In the essay it plainly does not. Dennett is awake, frightened, reasoning and even drafting a journal article while disembodied. What ends is his point of view on the world and his capacity to act.',
  },
]

const DISCUSSION = [
  'Dennett can aim “there” at Jupiter without effort but cannot aim “here” at the vat. What exactly is the difference between those two kinds of reference, and why does one resist correction by belief?',
  'He says the two-places-at-once answer became less interesting the more obviously true it got. Is that a sign that the question was confused, or that he answered a different question from the one he asked?',
  'Chapter five has nearly every criterion agreeing that Dennett survived the body swap. What exactly does a criterion have to give up to get that case right — and does that concession make Hubert inevitable?',
  'If you cannot tell which processor is driving, and neither can the person, does brain continuity still pick out a fact? What would it take for an undetectable fact to still be a fact?',
  'The passenger in the final scene is conscious, has intentions, and has no agency. Is it a person? Is it the same person as the one speaking? Do those two questions come apart?',
  'Dennett’s objections to there being two of him are mostly social: his wife, his salary, the embarrassment. Is that a failure of philosophical nerve, or is it a serious proposal about what personal identity is for?',
]

export default function InstructorGuide() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading
        eyebrow="For teaching"
        title="Instructor Guide and Sources"
        lede="This tool was built for Rutgers Philosophy 329: Minds, Machines and Persons, and is designed to work either as a projected 10–15 minute classroom demonstration or as independent study and exam revision. It requires no accounts, no installation and no network connection after the first load."
      />

      <div className="space-y-10">
        {/* Objectives */}
        <Panel className="p-5 sm:p-7">
          <h2 className="mb-4 font-[family-name:--font-display] text-2xl">
            Learning objectives
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-slate-400">
            After working through this tool a student should be able to:
          </p>
          <ol className="space-y-2.5">
            {OBJECTIVES.map((o, i) => (
              <li key={o} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border border-cyan-400/30 bg-cyan-400/10 text-[0.65rem] font-semibold text-cyan-300">
                  {i + 1}
                </span>
                {o}
              </li>
            ))}
          </ol>
        </Panel>

        {/* Classroom demo */}
        <section>
          <h2 className="mb-2 font-[family-name:--font-display] text-2xl">
            A 15-minute classroom demonstration
          </h2>
          <p className="mb-5 max-w-3xl text-sm leading-relaxed text-slate-400">
            Project the site and drive it yourself. The timings assume students have
            done the reading; if they have not, add five minutes to the first block.
            Turn animation off in the settings menu if the projector handles motion
            badly.
          </p>
          <ol className="space-y-3">
            {DEMO.map((d) => (
              <li key={d.minutes}>
                <Panel className="p-5">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <Pill color="#22d3ee">{d.minutes} min</Pill>
                    <h3 className="text-base font-medium text-slate-100">{d.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-400">{d.body}</p>
                  <Link
                    to={d.link}
                    className="mt-3 inline-block text-xs text-cyan-300/90 underline decoration-cyan-500/40 underline-offset-4 hover:text-cyan-200"
                  >
                    Open this chapter →
                  </Link>
                </Panel>
              </li>
            ))}
          </ol>
        </section>

        {/* Independent use */}
        <Panel className="p-5 sm:p-7">
          <h2 className="mb-4 font-[family-name:--font-display] text-2xl">
            Independent student use
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-[0.64rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                Recommended order
              </p>
              <ol className="space-y-1.5 text-sm leading-relaxed text-slate-300">
                <li>1. Pre-test in the assessment, before anything else.</li>
                <li>2. Story Mode, all seven chapters in order (10–15 min).</li>
                <li>3. Theory Explorer, to systematise what the chapters showed.</li>
                <li>4. Main assessment and reflections.</li>
                <li>5. Post-test, then the summary to see what to review.</li>
                <li>6. Concept Map as a revision reference before the exam.</li>
              </ol>
            </div>
            <div>
              <p className="mb-2 text-[0.64rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                How to tell whether it worked
              </p>
              <p className="text-sm leading-relaxed text-slate-400">
                The assessment includes a six-question pre-test and six matched
                post-test questions covering the same six ideas with different cases.
                The summary page shows both scores and a row-by-row comparison, so a
                student can see which specific concepts moved. Because everything is
                stored locally, students can screenshot the summary if you want it
                submitted.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                A softer signal worth watching for in discussion: whether students can
                name the specific case that changed their mind, rather than just
                reporting a change of view.
              </p>
            </div>
          </div>
        </Panel>

        {/* Misconceptions */}
        <section>
          <h2 className="mb-2 font-[family-name:--font-display] text-2xl">
            Common misconceptions
          </h2>
          <p className="mb-5 max-w-3xl text-sm leading-relaxed text-slate-400">
            Each of these is addressed somewhere in the tool, but they are worth having
            to hand when marking.
          </p>
          <div className="space-y-3">
            {MISCONCEPTIONS.map((m) => (
              <Panel key={m.wrong} className="p-5">
                <p className="mb-2 flex gap-2.5 text-sm leading-relaxed text-rose-200/90">
                  <span aria-hidden className="shrink-0">
                    ✕
                  </span>
                  {m.wrong}
                </p>
                <p className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                  <span aria-hidden className="shrink-0 text-emerald-400">
                    ✓
                  </span>
                  {m.right}
                </p>
              </Panel>
            ))}
          </div>
        </section>

        {/* Discussion */}
        <Panel className="p-5 sm:p-7">
          <h2 className="mb-4 font-[family-name:--font-display] text-2xl">
            Discussion questions
          </h2>
          <ol className="space-y-3">
            {DISCUSSION.map((d, i) => (
              <li key={d} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                <span className="shrink-0 font-[family-name:--font-mono] text-xs text-slate-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {d}
              </li>
            ))}
          </ol>
        </Panel>

        {/* Answer key */}
        <section>
          <h2 className="mb-2 font-[family-name:--font-display] text-2xl">Answer key</h2>
          <p className="mb-5 max-w-3xl text-sm leading-relaxed text-slate-400">
            Correct answers for the fifteen main assessment questions. Full explanations
            for every option, including the distractors, appear in the assessment itself
            as students answer.
          </p>
          <Panel className="overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100/[0.03] text-slate-500">
                <tr>
                  <th scope="col" className="px-4 py-2.5 font-medium">#</th>
                  <th scope="col" className="px-3 py-2.5 font-medium">Question</th>
                  <th scope="col" className="px-3 py-2.5 font-medium">Answer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-400/10">
                {QUIZ.map((q, i) => (
                  <tr key={q.id}>
                    <td className="px-4 py-2.5 text-slate-500">{i + 1}</td>
                    <td className="px-3 py-2.5 text-slate-300">{q.prompt}</td>
                    <td className="px-3 py-2.5 font-semibold whitespace-nowrap text-emerald-300">
                      {q.correctId.toUpperCase()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </section>

        {/* Accuracy and sources */}
        <section className="space-y-4">
          <h2 className="font-[family-name:--font-display] text-2xl">
            Sources and editorial notes
          </h2>

          <Callout kind="source" title="The reading">
            <p>
              Daniel C. Dennett, “Where Am I?”, in <em>Brainstorms: Philosophical Essays
              on Mind and Psychology</em> (Montgomery, VT: Bradford Books, 1978),
              pp. 310–323. The essay is widely anthologised and is also available online
              through the MIT Press Reader.
            </p>
            <p>
              All explanatory prose in this tool is original. The essay itself is not
              reproduced here; quoted phrases are short and used to identify specific
              moments in the argument. Students should read the original.
            </p>
            <p>
              The footnote Dennett attaches to his “non sum” remark is to Jaakko
              Hintikka, “Cogito ergo sum: Inference or Performance?”,{' '}
              <em>The Philosophical Review</em> 71 (1962), 3–32.
            </p>
          </Callout>

          <Callout kind="warning" title="Interpretive commitments, stated openly">
            <p>
              This tool deliberately does not resolve the essay. It presents four
              criteria of personal identity as live options, marks open philosophical
              questions as open, and never marks a reasonable position wrong. Where a
              question has a defensible right answer it is about what the text says or
              what follows from a stated distinction, not about which theory is true.
            </p>
            <p>
              The simulation behaves the way it does because the thought experiment
              grants certain assumptions — above all that a computational duplicate can
              reproduce a brain’s processing structure and speed. Those are premises of
              the case, not established facts, and the tool says so wherever it matters.
              Hubert is a thought-experimental duplicate of a specific brain and is not
              a model of any present-day machine learning system.
            </p>
            <p>
              The hypothetical second body is labelled as hypothetical in every place it
              appears, and is never presented as an event in the narrative.
            </p>
          </Callout>

          <Callout kind="note" title="Technical notes">
            <p>
              Built with React, TypeScript, Vite, Tailwind CSS and Motion. Entirely
              static and client-side: no backend, no API keys, no accounts, no analytics
              and no network requests after the page loads. Student answers live in{' '}
              <code className="rounded bg-slate-800/60 px-1 py-0.5 text-[0.85em]">
                localStorage
              </code>{' '}
              on the device and can be erased from the settings menu in the top right.
            </p>
            <p>
              The build uses relative asset paths and hash-based routing, so the
              contents of <code className="rounded bg-slate-800/60 px-1 py-0.5 text-[0.85em]">dist/</code>{' '}
              can be opened directly from a filesystem, copied to a flash drive, or
              dropped onto any static host without configuration.
            </p>
            <p>
              Keyboard navigation, visible focus rings, a skip link, ARIA roles on all
              custom controls and text alternatives for every diagram are included. The
              OS “reduce motion” setting is respected automatically, and there is a
              manual animation toggle in the settings menu.
            </p>
          </Callout>
        </section>

        {/* Chapter index */}
        <section>
          <h2 className="mb-4 font-[family-name:--font-display] text-2xl">
            Chapter index
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {CHAPTERS.map((c) => (
              <Link key={c.id} to={`/story/${c.id}`}>
                <Panel className="h-full p-4 transition-colors hover:border-slate-300/35">
                  <p className="text-sm font-medium text-slate-200">
                    {c.number}. {c.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {c.subtitle}
                  </p>
                </Panel>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
