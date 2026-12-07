import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { SystemDiagram } from '../../components/viz/SystemDiagram'
import { SystemReadout } from '../../components/viz/SystemReadout'
import { Button, Callout, Toggle } from '../../components/ui/primitives'
import { PredictionBlock } from '../../components/ui/PredictionBlock'
import { useMotionEnabled } from '../../state/progress'
import { useSim } from '../../sim/context'
import { PROCESSOR_META, type ProcessorId } from '../../sim/model'
import { useChapterPreset, Prose, Stage } from './shared'

const SENTENCE =
  'and so the question of where I am turns out to be several questions wearing a single coat each with an answer of its own'.split(
    ' ',
  )

interface Token {
  word: string
  by: ProcessorId
  clickBefore: boolean
}

/** Demonstrates that a switch mid-utterance produces nothing but a click. */
function SentenceDemo() {
  const { state, flipSwitch } = useSim()
  const [tokens, setTokens] = useState<Token[]>([])
  const [running, setRunning] = useState(false)
  const pendingClick = useRef(false)
  const activeRef = useRef<ProcessorId>(state.activeProcessor)

  useEffect(() => {
    if (activeRef.current !== state.activeProcessor) {
      activeRef.current = state.activeProcessor
      if (running) pendingClick.current = true
    }
  }, [state.activeProcessor, running])

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setTokens((prev) => {
        if (prev.length >= SENTENCE.length) {
          setRunning(false)
          return prev
        }
        const next: Token = {
          word: SENTENCE[prev.length],
          by: activeRef.current,
          clickBefore: pendingClick.current,
        }
        pendingClick.current = false
        return [...prev, next]
      })
    }, 300)
    return () => window.clearInterval(timer)
  }, [running])

  const finished = tokens.length >= SENTENCE.length
  const switchCount = tokens.filter((t) => t.clickBefore).length

  return (
    <div>
      <div className="min-h-32 rounded-xl border border-slate-400/15 bg-slate-950/50 p-5 text-lg leading-[2]">
        {tokens.length === 0 && (
          <span className="text-sm text-slate-600">
            Press play, then flip the master switch while the sentence is being spoken.
          </span>
        )}
        {tokens.map((t, i) => (
          <span key={i}>
            {t.clickBefore && (
              <span className="mx-1 rounded border border-slate-500/50 px-1.5 py-0.5 align-middle text-[0.6rem] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                click
              </span>
            )}
            <span style={{ color: state.switchLabelled ? PROCESSOR_META[t.by].color : '#cbd5e1' }}>
              {t.word}{' '}
            </span>
          </span>
        ))}
        {running && <span className="animate-pulse text-cyan-300">▊</span>}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          variant="primary"
          onClick={() => {
            if (finished) setTokens([])
            setRunning((r) => !r)
          }}
        >
          {running ? 'Pause' : finished ? 'Speak it again' : 'Speak'}
        </Button>
        <Button
          onClick={flipSwitch}
          disabled={!state.hubertRunning}
          aria-label="Flip the master switch"
        >
          Flip master switch
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setTokens([])
            setRunning(false)
          }}
        >
          Reset
        </Button>
      </div>

      {tokens.length > 0 && (
        <p className="mt-3 text-xs leading-relaxed text-slate-500">
          {switchCount === 0
            ? 'No switch yet. Flip it mid-sentence and watch what happens to the utterance.'
            : `Switched ${switchCount} ${switchCount === 1 ? 'time' : 'times'} mid-utterance. The sentence continued without a pause or a hitch of any kind. ${
                state.switchLabelled
                  ? 'The colour is a convenience for you — Dennett has no equivalent.'
                  : 'With the switch concealed, you cannot tell which processor produced which word. Neither can Dennett.'
              }`}
        </p>
      )}
    </div>
  )
}

const TIMELINE = [
  { id: 'built', label: 'Hubert is built', note: 'Before the very first operation.', kind: 'hubert' },
  { id: 'op', label: 'Yorick extracted', note: 'The brain goes into the Houston vat.', kind: 'yorick' },
  {
    id: 'parallel',
    label: 'Parallel run',
    note: 'Hamlet’s input is sent to Yorick and Hubert at once. Outputs match over days and weeks.',
    kind: 'hubert',
  },
  { id: 'tulsa', label: 'Tulsa and the disembodied year', note: 'Hubert is kept running in parallel throughout.', kind: 'hubert' },
  { id: 'reveal', label: 'Dennett is told', note: 'Only now, standing in front of the vat again.', kind: 'yorick' },
]

export default function Chapter6() {
  useChapterPreset('hubert-parallel')
  const animated = useMotionEnabled()
  const { state, report, patch } = useSim()

  return (
    <div className="space-y-8">
      <Prose>
        <p>
          Dennett decides that good old Yorick deserves a visit. He and his new body
          stride into the familiar lab to another round of applause from the
          technicians, who are of course congratulating themselves rather than him. He
          stands in front of the vat and, on a whim, flicks off the output transmitter
          switch exactly as he did on the first day.
        </p>
        <p>Nothing happens. No fainting spell, no nausea, no noticeable change at all.</p>
      </Prose>

      <Stage label="Chronology" title="Hubert existed long before you heard about it">
        <ol className="relative space-y-4 border-l border-slate-400/20 pl-6">
          {TIMELINE.map((t) => (
            <li key={t.id} className="relative">
              <span
                className="absolute -left-[1.84rem] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[#070b18]"
                style={{
                  background:
                    t.kind === 'hubert'
                      ? PROCESSOR_META.hubert.color
                      : PROCESSOR_META.yorick.color,
                }}
              />
              <p className="text-sm font-medium text-slate-200">{t.label}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{t.note}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-4 text-sm leading-relaxed text-slate-300">
          The reveal is late in the narrative and early in the chronology. Hubert was
          constructed before they ever operated, and run alongside Yorick on identical
          input before they dared send Dennett to Oklahoma. Getting this backwards is
          the single most common error in summaries of this essay.
        </p>
      </Stage>

      <Prose>
        <p>
          What they built is a computer program duplicating both the complete
          information-processing structure and the computational speed of his brain.
          Hamlet’s incoming signals were fed to Yorick’s transceivers and to the
          computer’s inputs simultaneously; Yorick’s outputs were beamed back to the
          body and also recorded and checked against Hubert’s. Over days and weeks the
          outputs were identical and synchronous.
        </p>
        <p>
          Dennett is careful about what this shows, and you should be too: it{' '}
          <em>did not prove</em> that they had succeeded in copying the brain’s
          functional structure. The empirical support was greatly encouraging. That is
          all.
        </p>
      </Prose>

      <Stage
        label="Interactive"
        title="The master switch"
        aside={
          <p className="text-xs leading-relaxed text-slate-500">
            In the essay the switch has two positions, B for Brain and H for Hubert.
            Dennett flips it back and forth and finds that, apart from the transitional
            click, he can detect no trace of a difference.
          </p>
        }
      >
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-5">
            <SentenceDemo />
            <SystemDiagram
              state={state}
              report={report}
              animated={animated}
            />
          </div>
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-400/15 bg-slate-950/40 p-1">
              <Toggle
                checked={state.hubertRunning}
                onChange={(v) => patch({ hubertRunning: v, sensoryToHubert: v })}
                label="Hubert powered and receiving input"
                description="Turn this off and Hubert stops being a candidate for anything."
                accent="#fbbf24"
              />
              <Toggle
                checked={!state.switchLabelled}
                onChange={(v) => patch({ switchLabelled: !v })}
                label="Conceal which processor is selected"
                description="Dennett leaves the switch positions deliberately unmarked, so he never knows which way he is switching."
                accent="#a78bfa"
              />
              <Toggle
                checked={state.sensoryToYorick}
                onChange={(v) => patch({ sensoryToYorick: v })}
                label="Sensory input to Yorick"
                accent="#22d3ee"
              />
              <Toggle
                checked={state.sensoryToHubert}
                onChange={(v) => patch({ sensoryToHubert: v })}
                disabled={!state.hubertRunning}
                label="Sensory input to Hubert"
                accent="#fbbf24"
              />
            </div>
            <SystemReadout state={state} report={report} />
          </div>
        </div>
      </Stage>

      <motion.div initial={false} animate={{ opacity: 1 }}>
        <Callout kind="warning" title="The mistake to avoid here">
          <p>
            Functionalism is a theory about what makes a state a mental state — namely
            the causal role it plays. It is <em>not</em> a criterion of personal
            identity. Granting that Hubert has all the same mental state types as Yorick
            leaves the question “is Hubert Dennett?” completely untouched.
          </p>
          <p>
            Nor does matching output establish that either system is conscious. The
            parallel run is evidence about behaviour and internal organisation. Dennett
            draws no conclusion about experience from it, and neither should you.
          </p>
        </Callout>
      </motion.div>

      <PredictionBlock
        id="ch6-hubert-built"
        kind="factual"
        correctId="before"
        question="When was Hubert built?"
        options={[
          { id: 'before', label: 'Before the first operation, though Dennett is only told about it now.' },
          { id: 'after-op', label: 'Just after the extraction, as a safety measure for the mission.' },
          { id: 'during-sleep', label: 'During the year-long sleep, as part of the re-embodiment.' },
          { id: 'now', label: 'Just now, which is why nothing happened when he cut Yorick’s output.' },
        ]}
        feedback={{
          before:
            'Correct. They constructed the duplicate before they had even operated on the first occasion, and ran it alongside Yorick before clearing him for Oklahoma.',
          'after-op':
            'Close on motive but wrong on timing. The construction preceded the surgery; only the side-by-side verification came after it.',
          'during-sleep':
            'By the time of the sleep, Hubert had already been running in parallel for a long while — including throughout the disembodied period.',
          now: 'Nothing happened because Hubert was already in control, having been running in parallel for a long time.',
        }}
        reveal={
          <p>
            Use the switch above with “conceal which processor is selected” turned on.
            Then try to work out, from the system’s behaviour alone, which processor is
            driving the body. You cannot, and neither can Dennett — which is the reason
            he eventually has the switch positions left unmarked on purpose.
          </p>
        }
        significance={
          <>
            <p>
              A criterion of identity that delivers an answer nobody — including the
              person themselves — could ever detect is in a difficult spot. That is the
              pressure Hubert puts on brain continuity: it still gives a verdict, but
              the verdict has become invisible.
            </p>
            <p>
              Dennett draws the practical conclusion rather than the metaphysical one.
              He has a spare brain. It makes no difference which one he runs, and the
              wear and fatigue on his body does not tire either of them, whether it is
              driving the body or merely spilling its output into thin air.
            </p>
          </>
        }
      />
    </div>
  )
}
