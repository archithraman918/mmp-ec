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
          The doctors are satisfied, so Dennett leaves his brain in Houston and takes a
          helicopter to Tulsa. He notes the phrasing — “that’s how I would put it, just
          off the top of my head as it were” — and reflects that his earlier panic was
          overblown. He is simply in two places at once.
        </p>
        <p>
          A mile underground he finds the warhead and is very glad indeed that he left
          his brain behind. Then the transceivers start to fail.
        </p>
      </Prose>

      <Stage
        label="Interactive"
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
              Recognition is not immediate. It takes several very anxious minutes before
              it dawns on him that his body is lying several hundred miles away, heart
              pulsing and lungs respirating but otherwise as dead as the body of any
              heart-transplant donor, its skull packed with useless broken electronic
              gear.
            </p>
            <p>
              And then something strange: the perspective shift he had found nearly
              impossible in the laboratory now happens by itself. He can still think
              himself back into the body under Tulsa, but it takes effort to sustain,
              and it is now plainly the illusion.
            </p>
          </Prose>

          <Callout kind="warning" title="The argument he flags as suspicious">
            <p>
              Dennett notices he has an argument. As the last radio signal died, did he
              not travel from Tulsa to Houston at the speed of light, without any
              increase in mass? What made that journey was surely himself — the massless
              centre of his being. A demonstration of the immateriality of the soul,
              built entirely out of physicalist premises.
            </p>
            <p>
              He introduces this as “one of those rushes of revelation of which we
              should be suspicious”, and he is right to. Nothing physical travelled. What
              changed is which description of his location is apt, and the absence of
              mass transfer is exactly what you would expect when no object has moved.
              Treat this passage as a specimen, not a conclusion.
            </p>
          </Callout>

          <Prose>
            <p>
              The joy of the discovery carries him through some very bad hours. Panic
              and nausea arrive stripped of their usual bodily signature — no adrenalin
              rush of tingles in the arms, no pounding heart, no premonitory salivation.
              A dread sinking feeling in his bowels briefly raises the hope that he is
              being reconnected, until its isolation convinces him it is simply the
              first of the phantom-body hallucinations any amputee would expect.
            </p>
            <p>
              He is, in his words, simultaneously fired up about how to communicate his
              discovery to the journals and bitter, lonely and filled with dread. Then
              the team sedates him, and he wakes to his favourite Brahms piano trio
              played in magnificent fidelity, directly into his auditory nerve. So{' '}
              <em>that</em> was why they wanted the list of his favourite recordings.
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
              This chapter separates two things that chapter three only distinguished in
              principle. Consciousness continues throughout — he is awake, frightened and
              reasoning the entire time. What ends is his point of view on the world and
              his capacity to act. A mind with no inputs and no outputs is not thereby a
              mind that has stopped.
            </p>
            <p>
              Keep that separation in hand. The essay’s final scene depends on it
              completely.
            </p>
          </>
        }
      />
    </div>
  )
}
