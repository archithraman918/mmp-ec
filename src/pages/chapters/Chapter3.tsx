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
    body: 'Dennett dismisses this with the familiar brain-transplant cases. If Tom and Dick swap brains, the person with Dick’s old body claims to be Tom and knows Tom’s life in intimate detail. The rule of thumb is that in a brain transplant you want to be the donor, not the recipient — which is why it is better described as a body transplant.',
  },
  {
    id: '2',
    title: 'Where Yorick goes, there goes Dennett',
    verdict: 'Tempting, hard to feel',
    verdictColor: '#fbbf24',
    body: 'He admits this begs the question against his own experience — he is plainly outside the vat, making guilty plans for lunch — but tests it with a legal fantasy. Suppose he flies to California, robs a bank and is caught. Is he tried in California where the robbery happened, or in Texas where “the brains of the outfit” were? Would California jail Hamlet while Yorick takes the waters in Texas? Would Texas jail Yorick while Hamlet catches the next boat to Rio? He concludes he would consider himself a free man either way: the state could relocate Yorick to Leavenworth and still fail to relocate him.',
  },
  {
    id: '3',
    title: 'Dennett is wherever he thinks he is',
    verdict: 'A step forward, with a catch',
    verdictColor: '#34d399',
    body: 'Generalised: at any time a person has a point of view, the location of that point of view is fixed by its own content, and that is where the person is. The catch is that this makes you infallible about your own location, and people get lost. Dennett notes that being lost in the woods still leaves you “right here in the familiar surroundings of your own body” — and that there are worse plights, one of which he suspects he is in.',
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
          Dennett is sitting on a folding chair, staring through plate glass at his own
          brain. He thinks, reasonably enough, “Well, here I am, staring at my own
          brain.” Then he stops, because as a physicalist he thinks that thought was
          tokened somewhere inside the thing in the tank — so shouldn’t he have thought{' '}
          <em>“Here I am, suspended in a bubbling fluid, being stared at by my own
          eyes”</em>?
        </p>
        <p>He tries. It will not take.</p>
      </Prose>

      <Stage
        label="Interactive"
        title="Aim a thought"
        aside={
          <p className="text-xs leading-relaxed text-slate-500">
            Dennett ran exactly this diagnostic on himself, thinking “the sun is shining
            over there” five times in rapid succession while mentally pointing somewhere
            different each time.
          </p>
        }
      >
        <p className="mb-4 text-sm leading-relaxed text-slate-400">
          Click a target to try to mean it. Your “there” can go anywhere in the solar
          system and then land on a freckle. See how far “here” gets.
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
                  Closing his eyes seems to help, and he manages it perhaps for a
                  fleeting instant — but he cannot be sure. And <em>that</em> is the
                  unsettling part. Not the failure. The discovery that he could not tell
                  whether he had succeeded.
                </p>
                <p className="text-slate-400">
                  How do you know where you mean by “here” when you think “here”? Could
                  you think you meant one place when in fact you meant another? Admitting
                  that would untie one of the few remaining bonds of intimacy between a
                  person and their own mental life.
                </p>
              </div>
            ) : (
              <p className="text-slate-300">
                That one lands without effort. A “there” can be lofted through the
                farthest reaches of space in an instant and then aimed with pinpoint
                accuracy at a freckle. Now try the last one.
              </p>
            )}
          </motion.div>
        )}
      </Stage>

      {vatTried && (
        <Callout kind="warning" title="The dilemma this leaves">
          <p>
            Either Dennett is doomed by sheer force of mental habit to think
            systematically false indexical thoughts — every “here” he thinks is wrong —
            or where a person is simply is not where their brain is. A physicalist has
            to take one of these, and neither is comfortable.
          </p>
        </Callout>
      )}

      <Stage
        label="Interactive"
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
                  ? 'The world arrives through Hamlet’s eyes and ears. The brain you are looking at is the one producing this very experience, and it still feels like something you are looking at rather than something you are.'
                  : 'From out here the picture is unambiguous: the processing is in the vat and the body is a remote terminal. Nothing in this diagram is puzzling. The puzzle only appears when you ask the system where it is.'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-400/15 bg-slate-950/40 p-4">
              <p className="mb-2 text-[0.65rem] font-semibold tracking-[0.16em] text-violet-300/70 uppercase">
                Why both views are needed
              </p>
              <p className="text-slate-300">
                Dennett’s two examples make the point. The Cinerama viewer twisting in
                his seat at roller-coaster footage undergoes an illusory shift. But
                workers handling dangerous material through feedback-controlled
                mechanical arms feel the heft and slipperiness of the containers in
                their metal fingers, know perfectly well where they are standing, and
                can flip the felt perspective in and out of the chamber like a Necker
                cube. They are not fooled, and the shift is real.
              </p>
            </div>
          </div>
        </div>
      </Stage>

      <Stage label="The three candidate answers" title="Dennett makes a list">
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
            The exercise above is the structure of his argument in miniature. Reference
            with “there” is effortless and flexible. Reference with “here” is anchored to
            something that will not move just because you have learned a fact about your
            own anatomy — and worse, you cannot audit it from the inside.
          </p>
        }
        significance={
          <p>
            This is why point of view cannot simply be legislated. Dennett notes that
            had he practised before the operation, thinking himself into the vat might
            now be second nature — and that the ease or difficulty of the exercise is
            presumably independent of the truth about where his brain actually is. A
            feeling that can be trained is not, by itself, evidence about metaphysics.
          </p>
        }
      />
    </div>
  )
}
