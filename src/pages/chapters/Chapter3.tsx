import { useState } from 'react'
import { motion } from 'motion/react'
import { SystemDiagram } from '../../components/viz/SystemDiagram'
import { FirstPersonView } from '../../components/viz/FirstPersonView'
import { Button, Callout } from '../../components/ui/primitives'
import { PredictionBlock } from '../../components/ui/PredictionBlock'
import { useMotionEnabled } from '../../state/progress'
import { useSim } from '../../sim/context'
import { useChapterPreset, Prose, Stage } from './shared'
import { cn } from '../../lib/cn'

const TARGETS = [
  { id: 'corner', word: 'there', label: 'the sunlit corner of the lab', ok: true },
  { id: 'lawn', word: 'there', label: 'the hospital’s front lawn', ok: true },
  { id: 'houston', word: 'there', label: 'Houston', ok: true },
  { id: 'mars', word: 'there', label: 'Mars', ok: true },
  { id: 'jupiter', word: 'there', label: 'Jupiter', ok: true },
  { id: 'freckle', word: 'there', label: 'the upper left quadrant of a freckle on my arm', ok: true },
  { id: 'lab', word: 'here', label: 'here in the lab', ok: true },
  { id: 'vat', word: 'here', label: 'here in the vat', ok: false },
]

const OPTIONS = [
  {
    id: '1',
    title: 'Where Hamlet goes, there goes Dennett',
    verdict: 'Refuted quickly',
    verdictColor: '#fb7185',
    body: 'A brain-transplant case puts pressure on this view. The person with the transplanted brain would remember the donor’s life and claim to be the donor.',
  },
  {
    id: '2',
    title: 'Where Yorick goes, there goes Dennett',
    verdict: 'Tempting, hard to feel',
    verdictColor: '#fbbf24',
    body: 'This fits the location of thought, but not Dennett’s experience. He feels outside the vat. Moving or imprisoning the brain alone would not clearly move or imprison the person.',
  },
  {
    id: '3',
    title: 'Dennett is wherever he thinks he is',
    verdict: 'A step forward, with a catch',
    verdictColor: '#34d399',
    body: 'This matches Dennett’s experience, but people can be mistaken about where they are. A point of view may matter without giving an infallible answer.',
  },
]

export default function Chapter3() {
  useChapterPreset('extracted')
  const animated = useMotionEnabled()
  const { state, report, patch } = useSim()
  const [tried, setTried] = useState<string[]>([])
  const [openOption, setOpenOption] = useState<string | null>('1')

  const vatTried = tried.includes('vat')
  const firstPerson = state.perspective === 'first-person'

  return (
    <div className="space-y-8">
      <Prose>
        <p>
          Dennett looks through the glass at his own brain. He naturally thinks, “Here I
          am, looking at my brain.” But the physical process producing that thought is
          inside the vat.
        </p>
        <p>He tries to think “Here I am in the vat.” It does not feel right.</p>
      </Prose>

      <Stage
        label="Try it"
        title="Test the words “here” and “there”"
        aside={
          <p className="text-xs leading-relaxed text-slate-500">
            Select several “there” targets. Then try “here in the vat.”
          </p>
        }
      >
        <p className="mb-4 text-sm leading-relaxed text-slate-400">
          Select a place and notice whether the thought is easy or difficult.
        </p>

        <div className="flex flex-wrap gap-2">
          {TARGETS.map((t) => {
            const isTried = tried.includes(t.id)
            return (
              <button
                key={t.id}
                onClick={() => setTried((prev) => (prev.includes(t.id) ? prev : [...prev, t.id]))}
                className={cn(
                  'rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors',
                  !isTried && 'border-slate-400/20 text-slate-300 hover:border-slate-300/40 hover:bg-slate-100/[0.04]',
                  isTried && t.ok && 'border-emerald-400/40 bg-emerald-400/[0.08] text-emerald-200',
                  isTried && !t.ok && 'border-rose-400/40 bg-rose-500/[0.08] text-rose-200',
                )}
              >
                <span className="mr-1.5 text-slate-500 italic">{t.word}:</span>
                {t.label}
                {isTried && (
                  <span className="ml-2" aria-hidden>
                    {t.ok ? '✓' : '✕'}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {tried.length > 0 && (
          <motion.div
            initial={animated ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            className="mt-5 rounded-xl border border-slate-400/15 bg-slate-950/40 p-4 text-sm leading-relaxed"
          >
            {vatTried ? (
              <div className="space-y-3">
                <p className="text-rose-200">
                  “Here am I, Daniel Dennett, suspended in a bubbling fluid, being
                  stared at by my own eyes.” No. It just doesn’t work.
                </p>
                <p className="text-slate-300">
                  He may manage it for a moment, but he cannot tell whether he succeeded.
                  That uncertainty is the important part.
                </p>
                <p className="text-slate-400">
                  Can a person be unsure what place their own word “here” refers to?
                </p>
              </div>
            ) : (
              <p className="text-slate-300">
                “There” is easy to aim at many places. Now try “here in the vat.”
              </p>
            )}
          </motion.div>
        )}
      </Stage>

      {vatTried && (
        <Callout kind="warning" title="The dilemma this leaves">
          <p>
            Either Dennett’s sense of “here” is mistaken, or the person’s location does
            not simply follow the brain’s location. The exercise does not decide which.
          </p>
        </Callout>
      )}

      <Stage
        label="Try it"
        title="Switch perspective"
        aside={
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              onClick={() =>
                patch({ perspective: firstPerson ? 'external' : 'first-person' })
              }
            >
              {firstPerson ? 'Step outside the system' : 'Enter the point of view'}
            </Button>
            <span className="text-xs text-slate-500">
              Same state, same moment. Only the vantage point changes.
            </span>
          </div>
        }
      >
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            {firstPerson ? (
              <FirstPersonView
                scene="lab"
                state={state}
                report={report}
                animated={animated}
              />
            ) : (
              <SystemDiagram state={state} report={report} animated={animated} />
            )}
          </div>
          <div className="space-y-4 text-sm leading-relaxed">
            <div className="rounded-xl border border-slate-400/15 bg-slate-950/40 p-4">
              <p className="mb-2 text-[0.65rem] font-semibold tracking-[0.16em] text-cyan-300/70 uppercase">
                {firstPerson ? 'From inside' : 'From outside'}
              </p>
              <p className="text-slate-300">
                {firstPerson
                  ? 'The world arrives through Hamlet’s eyes and ears. The brain still feels like something you are looking at.'
                  : 'The diagram shows processing in the vat and a body connected by radio. It does not show where the person is.'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-400/15 bg-slate-950/40 p-4">
              <p className="mb-2 text-[0.65rem] font-semibold tracking-[0.16em] text-violet-300/70 uppercase">
                Why both views are needed
              </p>
              <p className="text-slate-300">
                The outside view shows where the parts are. The inside view shows where
                experience seems centered. We need both descriptions, but they answer
                different questions.
              </p>
            </div>
          </div>
        </div>
      </Stage>

      <Stage label="Compare" title="Three possible answers">
        <div className="space-y-2.5">
          {OPTIONS.map((o) => {
            const open = openOption === o.id
            return (
              <div
                key={o.id}
                className="overflow-hidden rounded-xl border border-slate-400/15 bg-slate-950/30"
              >
                <button
                  onClick={() => setOpenOption(open ? null : o.id)}
                  aria-expanded={open}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-slate-100/[0.03]"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-slate-400/25 text-xs font-semibold text-slate-400">
                    {o.id}
                  </span>
                  <span className="min-w-0 flex-1 text-sm font-medium text-slate-200">
                    {o.title}
                  </span>
                  <span
                    className="hidden shrink-0 text-[0.66rem] font-semibold tracking-[0.1em] uppercase sm:inline"
                    style={{ color: o.verdictColor }}
                  >
                    {o.verdict}
                  </span>
                  <span aria-hidden className="shrink-0 text-slate-500">
                    {open ? '−' : '+'}
                  </span>
                </button>
                {open && (
                  <div className="border-t border-slate-400/12 px-4 py-4 text-sm leading-relaxed text-slate-300">
                    {o.body}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Stage>

      <PredictionBlock
        id="ch3-indexical"
        kind="factual"
        correctId="uncertain"
        question="What does Dennett say is the genuinely unsettling part of his failure to think “here in the vat”?"
        options={[
          { id: 'physicalism', label: 'That it refutes physicalism.' },
          { id: 'uncertain', label: 'That he could not be sure whether he had succeeded — so he may not know where he means by “here”.' },
          { id: 'vat', label: 'That the vat is an unpleasant thing to look at.' },
          { id: 'habit', label: 'That mental habits are hard to break.' },
        ]}
        feedback={{
          physicalism:
            'He remains a physicalist. The dilemma he states is between systematically false indexical thoughts and a person not being located where their brain is — not between physicalism and its denial.',
          uncertain:
            'Exactly. He writes that the discovery that he could not be sure was so unsettling, because it threatens the assumption that we have privileged access to what our own thoughts are about.',
          vat: 'He finds the whole business puzzling, but this is not what alarms him.',
          habit:
            'Mental habit is one horn of the dilemma, but the alarming discovery is epistemic: he cannot tell which horn he is on.',
        }}
        reveal={
          <p>
            “There” is easy to aim. “Here” stays tied to Dennett’s point of view even
            after he learns where his brain is.
          </p>
        }
        significance={
          <p>
            A feeling of location can matter without settling the physical or
            philosophical question of where a person is.
          </p>
        }
      />
    </div>
  )
}
