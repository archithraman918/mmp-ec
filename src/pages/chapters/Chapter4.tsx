import { useState } from 'react'
import { motion } from 'motion/react'
import { SystemDiagram } from '../../components/viz/SystemDiagram'
import { FirstPersonView } from '../../components/viz/FirstPersonView'
import { SystemReadout } from '../../components/viz/SystemReadout'
import { Button, Callout } from '../../components/ui/primitives'
import { PredictionBlock } from '../../components/ui/PredictionBlock'
import { useMotionEnabled } from '../../state/progress'
import { useSim } from '../../sim/context'
import { allChannelsOff, allChannelsOn } from '../../sim/model'
import { useChapterPreset, Prose, Stage } from './shared'
import { cn } from '../../lib/cn'

/** The failures happen in the order Dennett reports them. */
const SEQUENCE = [
  {
    label: 'All links intact',
    quote:
      'The Geiger counter’s pointer is off the dial. He radios Houston with his position, receives dismantling instructions, and sets to work with a cutting torch.',
  },
  {
    label: 'Hearing fails',
    quote:
      'He goes stone deaf. At first he thinks the earphones have broken, but he taps on his helmet and hears nothing. The auditory transceivers have gone.',
  },
  {
    label: 'Speech fails',
    quote:
      'He can still speak, so he starts telling them what has happened. In mid-sentence his vocal apparatus becomes paralysed.',
  },
  {
    label: 'Limb movement fails',
    quote: 'His right hand goes limp. Another transceiver gone.',
  },
  {
    label: 'Vision fails',
    quote:
      'He goes blind. He curses his luck, and then curses the scientists who led him into this. Deaf, dumb and blind, in a radioactive hole more than a mile under Tulsa.',
  },
  {
    label: 'The last link breaks',
    quote:
      'Whereas an instant before he had been buried alive in Oklahoma, now he was disembodied in Houston.',
  },
]

export default function Chapter4() {
  useChapterPreset('extracted')
  const animated = useMotionEnabled()
  const { state, report, patch } = useSim()
  const [step, setStep] = useState(0)

  const applyStep = (next: number) => {
    setStep(next)
    const ch = allChannelsOn()
    if (next >= 1) ch.hearing = false
    if (next >= 2) ch.speech = false
    if (next >= 3) ch.movement = false
    if (next >= 4) ch.vision = false
    if (next >= 5) {
      patch({
        channels: allChannelsOff(),
        connectedBody: null,
        motorEnabled: false,
        hamletDestroyed: true,
      })
      return
    }
    patch({
      channels: ch,
      connectedBody: 'hamlet',
      motorEnabled: true,
      hamletDestroyed: false,
    })
  }

  const current = SEQUENCE[step]
  const done = step >= SEQUENCE.length - 1

  return (
    <div className="space-y-8">
      <Prose>
        <p>
          Dennett leaves his brain in Houston and takes the radio-controlled body to
          Tulsa. At first every link works.
        </p>
        <p>
          Underground, the radio links begin to fail one by one.
        </p>
      </Prose>

      <Stage
        label="Try it"
        title="Lose the links, one at a time"
        aside={
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant={done ? 'outline' : 'danger'}
              onClick={() => applyStep(Math.min(step + 1, SEQUENCE.length - 1))}
              disabled={done}
            >
              {done ? 'All links severed' : 'Cut the next link'}
            </Button>
            <Button variant="ghost" onClick={() => applyStep(0)} disabled={step === 0}>
              Restore
            </Button>
            <span className="text-xs text-slate-500">
              Step {step + 1} of {SEQUENCE.length}
            </span>
          </div>
        }
      >
        <div className="mb-5 flex gap-1.5">
          {SEQUENCE.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                'h-1 flex-1 rounded-full transition-colors',
                i <= step ? (i === 0 ? 'bg-emerald-400/70' : 'bg-rose-400/70') : 'bg-slate-700/60',
              )}
              title={s.label}
            />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-4">
            <FirstPersonView
              scene="tunnel"
              state={state}
              report={report}
              animated={animated}
            />
            <motion.p
              key={step}
              initial={animated ? { opacity: 0, y: 6 } : false}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-slate-400/15 bg-slate-950/40 p-4 text-sm leading-relaxed text-slate-300"
            >
              <span className="mb-1 block text-[0.65rem] font-semibold tracking-[0.16em] text-rose-300/80 uppercase">
                {current.label}
              </span>
              {current.quote}
            </motion.p>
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

      {done && (
        <>
          <Prose>
            <p>
              When the last link breaks, Dennett can no longer sense or control the body
              under Tulsa. The body remains alive but unresponsive.
            </p>
            <p>
              His point of view now seems to be in Houston with the brain. The shift he
              could not force earlier now happens on its own.
            </p>
          </Prose>

          <Callout kind="warning" title="Do not jump to this conclusion">
            <p>
              Dennett jokes that he traveled from Tulsa to Houston without moving any
              mass. He immediately warns that this feeling is not proof of an
              immaterial soul. No physical object changed location.
            </p>
          </Callout>

          <Prose>
            <p>
              The story describes Dennett as frightened, lonely, and still able to
              think. The team later sends music directly to his auditory nerve.
            </p>
          </Prose>
        </>
      )}

      <PredictionBlock
        id="ch4-relocation"
        kind="philosophical"
        question="Yorick has not moved a millimetre. Hamlet has not moved either. Did Dennett change location when the last link broke?"
        options={[
          { id: 'yes', label: 'Yes. He was in Oklahoma and now he is in Texas.' },
          { id: 'no', label: 'No. He was in the vat the whole time; he just stopped being able to pretend otherwise.' },
          { id: 'pov', label: 'Only his point of view moved, and that is not the same as the person moving.' },
          { id: 'nothing', label: 'Nothing moved at all. Only which description was apt changed.' },
        ]}
        reveal={
          <>
            <p>
              The simulation is unambiguous about the physics and silent about the
              person. Every object is exactly where it was; what changed is which
              channels carry traffic. The headline above the diagram went from “Single
              processor, remote body” to “Disembodied”, and no coordinate in the system
              was updated to make that true.
            </p>
            <p>
              Dennett himself reports it as a change of location, and in the same breath
              warns you not to trust the feeling that makes it seem so.
            </p>
          </>
        }
        significance={
          <>
            <p>
              In the story, Dennett continues thinking after the links fail. What ends
              is his sensory connection to the body and his ability to control it.
            </p>
            <p>
              This does not prove that disconnection always preserves consciousness. It
              states what this thought experiment asks us to imagine.
            </p>
          </>
        }
      />
    </div>
  )
}
