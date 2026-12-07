import { useState } from 'react'
import { motion } from 'motion/react'
import { SystemDiagram } from '../../components/viz/SystemDiagram'
import { Button, Callout, Pill } from '../../components/ui/primitives'
import { PredictionBlock } from '../../components/ui/PredictionBlock'
import { useMotionEnabled } from '../../state/progress'
import { useSim } from '../../sim/context'
import { useChapterPreset, Prose, Stage } from './shared'

const CONTINUITIES = [
  {
    id: 'body',
    label: 'Bodily continuity',
    color: '#fb7185',
    status: 'Broken',
    detail:
      'Hamlet was never recovered and has largely returned to dust under Tulsa. Fortinbras is a different organism with a different history.',
  },
  {
    id: 'brain',
    label: 'Brain continuity',
    color: '#22d3ee',
    status: 'Unbroken',
    detail:
      'Yorick never left the vat. Not one neuron was involved in the change of body.',
  },
  {
    id: 'psych',
    label: 'Psychological continuity',
    color: '#a78bfa',
    status: 'Unbroken',
    detail:
      'Memories, beliefs, character and plans all carry through the year of sleep intact. Dennett recognises himself immediately in everything except the face.',
  },
  {
    id: 'appearance',
    label: 'Appearance',
    color: '#fbbf24',
    status: 'Changed',
    detail:
      'Bearded, heavier, bearing a family resemblance and the same look of spritely intelligence — but definitely a new face.',
  },
]

export default function Chapter5() {
  useChapterPreset('disembodied')
  const animated = useMotionEnabled()
  const { state, report, patch } = useSim()
  const [woken, setWoken] = useState(false)

  const wake = () => {
    setWoken(true)
    patch({
      connectedBody: 'fortinbras',
      hamletDestroyed: true,
      channels: {
        vision: true,
        hearing: true,
        touch: true,
        speech: true,
        movement: true,
      },
      motorEnabled: true,
    })
  }

  const sleep = () => {
    setWoken(false)
    patch({
      connectedBody: null,
      motorEnabled: false,
      channels: {
        vision: false,
        hearing: false,
        touch: false,
        speech: false,
        movement: false,
      },
    })
  }

  return (
    <div className="space-y-8">
      <Prose>
        <p>
          The project director’s voice arrives through a microphone that is now
          Dennett’s prosthetic ear. He confirms the diagnosis, promises that steps are
          being taken to re-embody him, declines to elaborate, and plays a few more
          records. Dennett drifts off.
        </p>
        <p>
          The sleep lasts, he later learns, the better part of a year.
        </p>
      </Prose>

      <Stage
        label="Interactive"
        title="Wake up"
        aside={
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={woken ? sleep : wake}>
              {woken ? 'Back to the disembodied year' : 'Wake up'}
            </Button>
            <span className="text-xs text-slate-500">
              {woken
                ? 'Yorick has not moved. Everything downstream of it has.'
                : 'Yorick is running in the vat with nothing attached.'}
            </span>
          </div>
        }
      >
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <SystemDiagram state={state} report={report} animated={animated} />

          <div className="space-y-4">
            {woken ? (
              <motion.div
                initial={animated ? { opacity: 0, y: 10 } : false}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-violet-400/25 bg-violet-400/[0.06] p-4"
              >
                <p className="mb-2 text-[0.65rem] font-semibold tracking-[0.16em] text-violet-300 uppercase">
                  The mirror
                </p>
                <p className="text-sm leading-relaxed text-slate-300">
                  He wakes fully restored to his senses, looks in the mirror, and is
                  startled by an unfamiliar face. The project director confirms it is a
                  new body and volunteers nothing about where it came from. Dennett
                  decides — wisely, he says in retrospect — not to pry.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  The view in the mirror still shows antennae, so he is not surprised to
                  learn that Yorick never left the life-support lab.
                </p>
              </motion.div>
            ) : (
              <div className="rounded-xl border border-slate-400/15 bg-slate-950/40 p-4">
                <p className="mb-2 text-[0.65rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  The disembodied year
                </p>
                <p className="text-sm leading-relaxed text-slate-400">
                  No body, no point of view, no capacity to act. Whatever is happening
                  in that vat, it is not a life anyone is leading.
                </p>
              </div>
            )}

            <div className="space-y-2">
              <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                What survived the swap
              </p>
              {CONTINUITIES.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl border border-slate-400/15 bg-slate-950/40 p-3.5"
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-sm text-slate-200">{c.label}</span>
                    <Pill color={woken ? c.color : undefined}>
                      {woken ? c.status : 'pending'}
                    </Pill>
                  </div>
                  {woken && (
                    <p className="text-xs leading-relaxed text-slate-400">{c.detail}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Stage>

      <Prose>
        <p>
          Dennett’s own verdict is unhesitating. The acquisition of a new body, he
          writes, leaves one’s person intact; after a period of adjustment to a new
          voice and new muscular strengths and weaknesses, the personality is by and
          large preserved too. He points out that more dramatic changes in personality
          are routinely observed in people who have had extensive plastic surgery, to
          say nothing of sex change operations, and that nobody contests the survival of
          the person in those cases.
        </p>
        <p>
          Within a short time the novelty is gone so completely that he cannot recover
          it to consciousness or even to memory. The view in the mirror becomes utterly
          familiar. He names the new body <em>Fortinbras</em>, after the outsider who
          inherits the kingdom.
        </p>
      </Prose>

      <Callout kind="note" title="What this chapter is for">
        <p>
          Chapter two separated brain from body in space. This chapter destroys the body
          outright and substitutes another, and the person walks away unharmed. If any
          single episode in the essay refutes a bodily criterion of personal identity,
          it is this one — and note that it does so without any appeal to exotic
          technology beyond what has already been granted.
        </p>
      </Callout>

      <PredictionBlock
        id="ch5-new-body"
        kind="philosophical"
        question="Same brain, same memories, same character, different body. Is the person in Fortinbras the same person who went down the shaft under Tulsa?"
        options={[
          { id: 'same', label: 'Yes, straightforwardly. Nothing that matters to identity changed.' },
          { id: 'mostly', label: 'Yes, but something real was lost — the body was part of who he was.' },
          { id: 'different', label: 'No. A different organism is a different person, however it feels from inside.' },
          { id: 'unclear', label: 'There is no fact of the matter; we are deciding how to use a word.' },
        ]}
        reveal={
          <>
            <p>
              Three of the four criteria you will meet in the Theory Explorer say the
              person survived: brain continuity, psychological continuity and
              functionalism all deliver that verdict without strain. Only bodily
              continuity says otherwise, and it has to say that Dennett died under
              Tulsa and that someone new is giving the lecture.
            </p>
            <p>
              That is close to a consensus, and it is the most settled moment in the
              whole essay. Enjoy it — it does not last past the next chapter.
            </p>
          </>
        }
        significance={
          <>
            <p>
              Watch what the agreement costs. To get this case right, a criterion has to
              let identity ride on something other than the organism — and whatever it
              rides on instead is the thing that can be copied. Psychological continuity
              and functional organisation are both duplicable in a way that a particular
              living body is not.
            </p>
            <p>
              The move that rescues Dennett from Tulsa is the same move that makes
              Hubert possible.
            </p>
          </>
        }
      />
    </div>
  )
}
