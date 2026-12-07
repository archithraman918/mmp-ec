import { useState } from 'react'
import { motion } from 'motion/react'
import { SystemDiagram } from '../../components/viz/SystemDiagram'
import { SystemReadout } from '../../components/viz/SystemReadout'
import { FirstPersonView } from '../../components/viz/FirstPersonView'
import { Button, Callout, Pill, Toggle } from '../../components/ui/primitives'
import { PredictionBlock, ReflectionBox } from '../../components/ui/PredictionBlock'
import { useMotionEnabled } from '../../state/progress'
import { useSim } from '../../sim/context'
import { PROCESSOR_META } from '../../sim/model'
import { useChapterPreset, Prose, Stage } from './shared'
import { cn } from '../../lib/cn'

function Stream({
  name,
  color,
  inControl,
  experience,
  intention,
  concealed,
}: {
  name: string
  color: string
  inControl: boolean
  experience: string
  intention: string
  concealed: boolean
}) {
  return (
    <div
      className="rounded-xl border p-4"
      style={{ borderColor: `${color}44`, background: `${color}0d` }}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span
          className="text-sm font-semibold tracking-[0.1em] uppercase"
          style={{ color }}
        >
          {concealed ? 'Processor' : name}
        </span>
        <Pill color={inControl ? '#34d399' : '#fb7185'}>
          {inControl ? 'Hands on the wheel' : 'Passenger'}
        </Pill>
      </div>
      <dl className="space-y-3 text-xs leading-relaxed">
        <div>
          <dt className="text-slate-500">Experiences</dt>
          <dd className="text-slate-300">{experience}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Intends</dt>
          <dd className="text-slate-200">{intention}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Result</dt>
          <dd className={inControl ? 'text-emerald-300' : 'text-rose-300'}>
            {inControl
              ? 'The body does it.'
              : 'Nothing. No trace of it reaches the outside world.'}
          </dd>
        </div>
      </dl>
    </div>
  )
}

export default function Chapter7() {
  useChapterPreset('hubert-parallel')
  const animated = useMotionEnabled()
  const { state, report, patch, flipSwitch } = useSim()
  const [showEnding, setShowEnding] = useState(false)

  const divergence = state.synchronized ? 0 : state.divergence
  const active = report.processors.find((p) => p.id === state.activeProcessor)!
  const passenger = report.processors.find((p) => p.id !== state.activeProcessor)!
  const concealed = report.concealed

  const setDivergence = (v: number) => {
    patch({ divergence: v, synchronized: v <= 0.001 })
  }

  return (
    <div className="space-y-8">
      <Prose>
        <p>
          Dennett carries the master switch with him. It chooses whether Yorick or
          Hubert controls the body.
        </p>
        <p>
          The positions are unmarked. He cannot tell which processor is selected.
        </p>
        <p>Every time he has flipped it so far, nothing has happened.</p>
      </Prose>

      <Stage
        label="Try it"
        title="Let the processors drift apart"
        aside={
          <p className="text-xs leading-relaxed text-slate-500">
            Move the slider. The processors begin with the same input, but their
            intentions slowly become different.
          </p>
        }
      >
        <div className="mb-6">
          <label
            htmlFor="divergence"
            className="mb-2 flex items-center justify-between text-sm"
          >
            <span className="text-slate-300">Divergence between the processors</span>
            <span className="font-[family-name:--font-mono] text-xs text-slate-500">
              {Math.round(divergence * 100)}%
            </span>
          </label>
          <input
            id="divergence"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={divergence}
            aria-valuetext={`${Math.round(divergence * 100)} percent ${
              divergence < 0.1 ? 'synchronized' : divergence > 0.8 ? 'strongly diverged' : 'diverging'
            }`}
            onChange={(e) => setDivergence(Number(e.target.value))}
            className="w-full accent-rose-400"
          />
          <div className="mt-1.5 flex justify-between text-[0.68rem] text-slate-500">
            <span>Perfectly synchronised</span>
            <span>Very different intentions</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-3">
            <Stream
              name={active.name}
              color={concealed ? '#cbd5e1' : PROCESSOR_META[active.id].color}
              inControl
              experience={active.experience}
              intention={active.intention}
              concealed={concealed}
            />
            <Stream
              name={passenger.name}
              color={concealed ? '#94a3b8' : PROCESSOR_META[passenger.id].color}
              inControl={false}
              experience={passenger.experience}
              intention={passenger.intention}
              concealed={concealed}
            />
            <div className="flex flex-wrap gap-2 pt-1">
              <Button onClick={flipSwitch}>Flip master switch</Button>
              <Button variant="ghost" onClick={() => setDivergence(0)}>
                Resynchronise
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <SystemDiagram
              state={state}
              report={report}
              animated={animated}
            />
            <SystemReadout state={state} report={report} />
          </div>
        </div>
      </Stage>

      {divergence > 0.2 && (
        <motion.div initial={animated ? { opacity: 0, y: 10 } : false} animate={{ opacity: 1, y: 0 }}>
          <Stage label="Notice" title="What the passenger receives">
            <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
              <div className="relative">
                <FirstPersonView
                  scene="auditorium"
                  state={state}
                  report={report}
                  animated={animated}
                  processorId={passenger.id}
                />
                <div
                  className={cn(
                    'pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center',
                  )}
                >
                  <span className="rounded-lg border border-rose-400/50 bg-rose-950/70 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-rose-200 uppercase backdrop-blur-sm">
                    Passenger — no motor control
                  </span>
                </div>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-slate-300">
                <p>
                  The passenger receives the body’s sensory input and forms intentions.
                  Its motor output does not reach the muscles.
                </p>
                <p>
                  In the story, the passenger later reports hearing speech it did not
                  intend and watching hands perform actions it did not choose.
                </p>
                <p className="text-slate-400">
                  This clearly separates experience from control. It does not by itself
                  settle how many people exist.
                </p>
              </div>
            </div>
          </Stage>
        </motion.div>
      )}

      <Stage
        label="The ending"
        title="So let’s give it a try…"
        aside={
          <Button
            variant="primary"
            onClick={() => {
              if (!showEnding) flipSwitch()
              setShowEnding((v) => !v)
            }}
          >
            {showEnding ? 'Hide the ending' : 'Flip the switch and reveal the ending'}
          </Button>
        }
      >
        {showEnding ? (
          <motion.div
            initial={animated ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 text-[0.97rem] leading-[1.75] text-slate-300"
          >
            <p>
              A different processor finishes the lecture. The processors had already
              drifted apart. The passenger had no way to control the body or announce
              itself.
            </p>
            <p>
              Neither processor knows whether it is Yorick or Hubert. The one now in
              control promises to care for the trapped one and offers to decide control
              fairly.
            </p>
            <p className="text-slate-400">
              It ends by saying, “I think I’d — we’d — better sit down.”
            </p>
          </motion.div>
        ) : (
          <p className="text-sm leading-relaxed text-slate-500">
            Dennett ends his talk by reaching for the switch at his waist, noting that
            nothing has ever happened before, and flipping it in front of the audience.
          </p>
        )}
      </Stage>

      {showEnding && (
        <Callout kind="note" title="What the story establishes">
          <p>
            Two distinct processors now report different intentions while sharing one
            body. Only one controls the muscles. The story presents both as reporting
            experience, but matching or diverging output does not independently prove
            consciousness or tell us how many people there are.
          </p>
        </Callout>
      )}

      <Stage
        label="Clearly marked hypothetical"
        title="The second body — which never happens"
        aside={
          <Toggle
            checked={state.secondBodyConnected}
            onChange={(v) =>
              patch({
                secondBodyConnected: v,
                secondBodyProcessor: v ? (state.activeProcessor === 'yorick' ? 'hubert' : 'yorick') : null,
                synchronized: v ? false : state.synchronized,
                divergence: v ? 1 : state.divergence,
              })
            }
            label="Wire the spare processor to a second body"
            description="An extension for exploring branching. This is not an event in the story."
            accent="#f472b6"
          />
        }
      >
        <Callout kind="hypothetical">
          <p>
            Dennett raises this as a worry, not an event. If the spare processor were
            connected to another body, the story would branch into two lives. It is not
            obvious which later person, if either, would be the original Dennett.
          </p>
          <p>
            Use this only as a separate hypothetical. It does not happen in the essay.
          </p>
        </Callout>

        {state.secondBodyConnected && (
          <div className="mt-5">
            <SystemDiagram
              state={state}
              report={report}
              animated={animated}
            />
          </div>
        )}
      </Stage>

      <PredictionBlock
        id="ch7-who"
        kind="philosophical"
        question="At the end, two processors report different intentions while sharing one body. How many people are there?"
        options={[
          { id: 'one', label: 'One. There is one body, one life, one public person.' },
          { id: 'two', label: 'Two. There are two streams of experience, and that is what counts.' },
          { id: 'one-and-half', label: 'One person and one trapped subject who is not leading a life.' },
          { id: 'noanswer', label: 'The question has no determinate answer, and that is the point.' },
        ]}
        reveal={
          <>
            <p>
              The simulation can tell you exactly how many processors are running, what
              each one receives, and what each one intends. It cannot tell you how many
              people there are, and no setting you can reach from the control panel
              will make it able to.
            </p>
            <p>
              That is not a limitation of the model. It is the result. Every physical
              and functional fact is on the table and the question is still open.
            </p>
          </>
        }
        significance={
          <>
            <p>
              Compare your answer here with the one you gave in chapter one. The cases in
              between were designed to put pressure on each candidate in turn: bodily
              continuity died with Hamlet, brain continuity went invisible with Hubert,
              psychological continuity split in two here, and functionalism never
              claimed to answer the question in the first place.
            </p>
            <p>
              Dennett does not supply a winner. What the essay supplies is a much
              clearer sense of what a winner would have to do.
            </p>
          </>
        }
      />

      <ReflectionBox
        id="ref-switch"
        prompt="Dennett carries the master switch and flips it every few months without knowing which way it goes. Would you flip it? Say what you think is at stake in the flip, and whether anything about you would change."
      />
    </div>
  )
}
