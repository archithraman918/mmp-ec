import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { BrainVatGlyph, DennettGlyph } from '../components/viz/glyphs'
import { Callout, Panel, TaskGuide } from '../components/ui/primitives'
import { CHAPTERS } from '../data/chapters'
import { useMotionEnabled, useProgress } from '../state/progress'

const SECTION_CARDS = [
  {
    to: '/story',
    eyebrow: 'Step 2 · about 15 minutes',
    title: 'Learn the story',
    body: 'Follow the story in seven short chapters. Choose an answer, try the setup, and see whether you change your mind.',
    accent: '#22d3ee',
    minutes: '10–15 min',
  },
  {
    to: '/lab',
    eyebrow: 'Step 3 · about 10 minutes',
    title: 'Try the lab',
    body: 'Complete three guided challenges. Then change the body, senses, movement, and processors yourself.',
    accent: '#a78bfa',
    minutes: 'Open-ended',
  },
  {
    to: '/theories',
    eyebrow: 'Optional review',
    title: 'Compare ideas',
    body: 'See how three views of personal identity respond to the same parts of the story. Learn how functionalism asks a different question.',
    accent: '#fbbf24',
    minutes: '5 min',
  },
  {
    to: '/concepts',
    eyebrow: 'Optional review',
    title: 'Review key concepts',
    body: 'Read plain definitions and examples for the most important ideas in the story.',
    accent: '#34d399',
    minutes: 'Reference',
  },
  {
    to: '/assessment',
    eyebrow: 'Steps 1 and 4 · about 15 minutes',
    title: 'Check your learning',
    body: 'Start with six quick questions. Return after the story and lab to answer questions with helpful explanations.',
    accent: '#f472b6',
    minutes: '10 min',
  },
  {
    to: '/guide',
    eyebrow: 'For teaching',
    title: 'Instructor Guide',
    body: 'Learning objectives, a 10–15 minute classroom demonstration script, discussion questions, common misconceptions and sources.',
    accent: '#94a3b8',
    minutes: 'Reference',
  },
]

export default function Introduction() {
  const animated = useMotionEnabled()
  const { progress } = useProgress()
  const started = progress.chaptersCompleted.length > 0
  const nextChapter =
    CHAPTERS.find((c) => !progress.chaptersCompleted.includes(c.id)) ?? CHAPTERS[0]

  const fade = (delay: number) =>
    animated
      ? {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        }
      : {}

  return (
    <div>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-24 lg:pb-28">
          <motion.div {...fade(0)}>
            <p className="mb-5 text-[0.7rem] font-semibold tracking-[0.42em] text-cyan-300/70 uppercase">
              A guided philosophy activity
            </p>
            <h1 className="font-[family-name:--font-display] text-5xl leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
              Where
              <br />
              Am I?
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              A story about a brain, two bodies, and one difficult question: where is the person?
            </p>
            <p className="mt-4 max-w-xl text-[0.97rem] leading-relaxed text-slate-400">
              Daniel Dennett imagines that his brain is removed and connected to his
              body by radio. Later, the story adds a new body and a computer copy of the
              brain. You will control this setup and decide what it tells us about a
              person’s identity.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to={started ? `/story/${nextChapter.id}` : '/assessment?stage=pre'}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl border border-cyan-400/50 bg-cyan-400/15 px-7 py-3.5 text-[0.95rem] font-medium text-cyan-50 transition-colors hover:bg-cyan-400/25"
              >
                {started ? `Continue with Chapter ${nextChapter.number}` : 'Start with 6 quick questions'}
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
              <Link
                to="/story"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-400/25 px-6 py-3.5 text-[0.95rem] text-slate-300 transition-colors hover:border-slate-300/40 hover:text-slate-100"
              >
                Go straight to the story
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
              <span>30–45 minutes</span>
              <span aria-hidden>·</span>
              <span>Runs entirely in your browser</span>
              <span aria-hidden>·</span>
              <span>Progress saved on this device only</span>
            </div>
          </motion.div>

          <motion.div {...fade(0.18)} className="relative">
            <svg viewBox="0 0 420 520" className="h-auto w-full max-w-md mx-auto" role="img" aria-label="A human brain suspended in a life-support vat, connected by glowing links to an unresolved question mark.">
              <g transform="translate(180 210)">
                <BrainVatGlyph
                  color="#22d3ee"
                  active
                  animated={animated}
                  label="YORICK"
                  sublabel="Houston, Texas"
                />
              </g>
              <g stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="2" fill="none">
                <path
                  d="M250 300 C 330 330 340 380 332 420"
                  strokeDasharray="3 12"
                  strokeLinecap="round"
                  style={animated ? { animation: 'dash-flow 6s linear infinite' } : undefined}
                />
                <path
                  d="M210 404 C 250 432 290 436 320 432"
                  strokeDasharray="3 12"
                  strokeLinecap="round"
                  style={animated ? { animation: 'dash-flow 8s linear infinite' } : undefined}
                />
              </g>
              <g transform="translate(336 448)">
                <DennettGlyph animated={animated} />
              </g>
              <text x="336" y="516" textAnchor="middle" fontSize="14" fill="#64748b" letterSpacing="0.16em">
                DENNETT — ?
              </text>
            </svg>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <TaskGuide
          title="Your recommended path"
          steps={[
            'Answer 6 quick questions. This is only a starting point.',
            'Work through the 7 short story chapters.',
            'Complete the 3 guided lab challenges.',
            'Return to the assessment and check what you learned.',
          ]}
        />
      </section>

      {/* ---------------- What this is ---------------- */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <Panel className="p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="mb-4 font-[family-name:--font-display] text-2xl">
                What will you do?
              </h2>
              <div className="space-y-3.5 text-[0.95rem] leading-relaxed text-slate-300">
                <p>
                  Each chapter changes one part of the setup. First the brain moves.
                  Then connections fail. Later, a new body and a computer copy are
                  added.
                </p>
                <p>
                  You will choose an answer before each change, try the setup, read what
                  happened, and answer again. Some questions have a factually correct
                  answer about the story. Questions about personal identity stay open.
                </p>
              </div>

            </div>

            <div className="space-y-4">
              <Callout kind="source" title="The reading">
                <p>
                  Daniel C. Dennett, “Where Am I?”, in <em>Brainstorms: Philosophical
                  Essays on Mind and Psychology</em> (Bradford Books, 1978).
                </p>
                <p className="text-slate-400">
                  This tool explains and visualises the argument in its own words. It
                  does not reproduce the essay, and it is not a substitute for reading
                  it.
                </p>
              </Callout>
              <Callout kind="warning" title="One thing to keep straight">
                <p>
                  The story ends with two processors linked to one body. The second-body
                  setup does not happen in the story. The lab labels it
                  “hypothetical” whenever it appears.
                </p>
              </Callout>
            </div>
          </div>
        </Panel>
      </section>

      {/* ---------------- Sections ---------------- */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="mb-6 font-[family-name:--font-display] text-2xl">
          Choose a section
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SECTION_CARDS.map((card, i) => (
            <motion.div key={card.to} {...fade(0.05 * i)}>
              <Link
                to={card.to}
                className="group glass flex h-full flex-col rounded-2xl p-5 transition-colors hover:border-slate-300/35"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span
                    className="text-[0.66rem] font-semibold tracking-[0.18em] uppercase"
                    style={{ color: card.accent }}
                  >
                    {card.eyebrow}
                  </span>
                  <span className="text-[0.66rem] text-slate-500">{card.minutes}</span>
                </div>
                <h3 className="mb-2 text-lg font-medium text-slate-100">{card.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-slate-400">{card.body}</p>
                <span
                  aria-hidden
                  className="mt-4 text-sm transition-transform group-hover:translate-x-1"
                  style={{ color: card.accent }}
                >
                  Open →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------- Chapter list ---------------- */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <h2 className="mb-6 font-[family-name:--font-display] text-2xl">
          The seven chapters
        </h2>
        <ol className="grid gap-3 md:grid-cols-2">
          {CHAPTERS.map((ch) => {
            const done = progress.chaptersCompleted.includes(ch.id)
            return (
              <li key={ch.id}>
                <Link
                  to={`/story/${ch.id}`}
                  className="glass flex items-start gap-4 rounded-xl p-4 transition-colors hover:border-slate-300/35"
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border text-sm font-semibold ${
                      done
                        ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
                        : 'border-slate-400/25 text-slate-400'
                    }`}
                  >
                    {done ? '✓' : ch.number}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-slate-200">
                      {ch.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                      {ch.subtitle}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
