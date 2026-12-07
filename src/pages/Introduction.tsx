import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { BrainVatGlyph, DennettGlyph } from '../components/viz/glyphs'
import { Callout, Panel, Pill } from '../components/ui/primitives'
import { CHAPTERS } from '../data/chapters'
import { useMotionEnabled, useProgress } from '../state/progress'

const SECTION_CARDS = [
  {
    to: '/story',
    eyebrow: 'Seven chapters',
    title: 'Story Mode',
    body: 'Walk the thought experiment in order. Each chapter changes exactly one thing and asks you to commit to a prediction before you see what happens.',
    accent: '#22d3ee',
    minutes: '10–15 min',
  },
  {
    to: '/lab',
    eyebrow: 'Sandbox',
    title: 'Identity Laboratory',
    body: 'Free control of the whole apparatus. Cut individual nerves, reroute sensory input, hide the master switch, desynchronise the processors, add a second body.',
    accent: '#a78bfa',
    minutes: 'Open-ended',
  },
  {
    to: '/theories',
    eyebrow: 'Four criteria',
    title: 'Theory Explorer',
    body: 'Run bodily, brain and psychological continuity — and functionalism — against the same five scenarios and watch where each one breaks.',
    accent: '#fbbf24',
    minutes: '5 min',
  },
  {
    to: '/concepts',
    eyebrow: 'Review',
    title: 'Concept Map',
    body: 'Eighteen linked concepts with definitions, examples, the common misconception, and a jump straight to the experiment that demonstrates each one.',
    accent: '#34d399',
    minutes: 'Reference',
  },
  {
    to: '/assessment',
    eyebrow: 'Check yourself',
    title: 'Knowledge Assessment',
    body: 'A short pre-test, fifteen questions with explanations for every option, three ungraded reflections, and a matched post-test.',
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
              Interactive Philosophy Lab
            </p>
            <h1 className="font-[family-name:--font-display] text-5xl leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
              Where
              <br />
              Am I?
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              An interactive exploration of consciousness, identity, and the mind.
            </p>
            <p className="mt-4 max-w-xl text-[0.97rem] leading-relaxed text-slate-400">
              In 1978 Daniel Dennett published a short story in which his brain is
              removed, kept alive in a vat in Houston, and connected to his body by
              radio. This is that experiment, built so you can run it yourself — cut the
              connections, swap the body, duplicate the brain, and watch your intuitions
              about where you are come apart one at a time.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to={started ? `/story/${nextChapter.id}` : '/story'}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl border border-cyan-400/50 bg-cyan-400/15 px-7 py-3.5 text-[0.95rem] font-medium text-cyan-50 transition-colors hover:bg-cyan-400/25"
              >
                {started ? `Resume at Chapter ${nextChapter.number}` : 'Begin experiment'}
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
              <Link
                to="/lab"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-400/25 px-6 py-3.5 text-[0.95rem] text-slate-300 transition-colors hover:border-slate-300/40 hover:text-slate-100"
              >
                Skip to the laboratory
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
              <span>10–15 minutes end to end</span>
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

      {/* ---------------- What this is ---------------- */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <Panel className="p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="mb-4 font-[family-name:--font-display] text-2xl">
                What you are going to do
              </h2>
              <div className="space-y-3.5 text-[0.95rem] leading-relaxed text-slate-300">
                <p>
                  Dennett’s essay is a controlled experiment disguised as a spy story.
                  Each stage holds everything fixed except one variable — first your
                  location, then your connection to a body, then which body, then what
                  your brain is made of, then whether there is one of you or two — and
                  asks what your intuitions do in response.
                </p>
                <p>
                  Reading about that is much harder than running it. So in each chapter
                  you will be asked to commit to a prediction first, then manipulate the
                  system yourself, then see what happens, then decide whether you want to
                  change your answer. The point is not to arrive at the correct theory of
                  personal identity. It is to find out which parts of your own view you
                  can actually defend.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <Pill color="#22d3ee">Consciousness</Pill>
                <Pill color="#a78bfa">Personal identity</Pill>
                <Pill color="#fbbf24">Functionalism</Pill>
                <Pill color="#34d399">Multiple realizability</Pill>
                <Pill color="#f472b6">Agency</Pill>
                <Pill color="#60a5fa">Mind–body problem</Pill>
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
                  The essay ends with <em>two minds in one body</em>, not two bodies. The
                  second-body scenario is something Dennett worries about and takes
                  precautions against; it never happens. Anywhere this tool explores it,
                  it is labelled as hypothetical.
                </p>
              </Callout>
            </div>
          </div>
        </Panel>
      </section>

      {/* ---------------- Sections ---------------- */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="mb-6 font-[family-name:--font-display] text-2xl">
          Six ways in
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
