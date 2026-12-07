import { useState } from 'react'
import { motion } from 'motion/react'
import { CHARACTERS, CHARACTERS_BY_ID } from '../../data/characters'
import { BrainGlyph, BodyGlyph, DennettGlyph, ProcessorGlyph } from '../../components/viz/glyphs'
import { Callout, Pill } from '../../components/ui/primitives'
import { PredictionBlock } from '../../components/ui/PredictionBlock'
import { useMotionEnabled } from '../../state/progress'
import { useChapterPreset, Prose, Stage } from './shared'
import { cn } from '../../lib/cn'

function CharacterArt({ id, animated }: { id: string; animated: boolean }) {
  const c = CHARACTERS_BY_ID[id]
  if (id === 'dennett') {
    return (
      <svg viewBox="-70 -70 140 140" className="h-24 w-24" aria-hidden>
        <DennettGlyph animated={animated} />
      </svg>
    )
  }
  if (id === 'hubert') {
    return (
      <svg viewBox="-110 -110 220 200" className="h-24 w-24" aria-hidden>
        <g transform="scale(0.78)">
          <ProcessorGlyph color={c.color} active animated={animated} label="" />
        </g>
      </svg>
    )
  }
  if (id === 'yorick') {
    return (
      <svg viewBox="-70 -70 140 140" className="h-24 w-24" aria-hidden>
        <g transform="translate(0 6) scale(1.05)">
          <BrainGlyph color={c.color} />
        </g>
      </svg>
    )
  }
  return (
    <svg viewBox="-70 -130 140 250" className="h-24 w-24" aria-hidden>
      <BodyGlyph
        color={c.color}
        alive
        responsive
        animated={animated}
        antennae={id === 'hamlet'}
        label=""
      />
    </svg>
  )
}

export default function Chapter1() {
  useChapterPreset('intact')
  const animated = useMotionEnabled()
  const [selected, setSelected] = useState<string>('yorick')
  const active = CHARACTERS_BY_ID[selected]

  return (
    <div className="space-y-8">
      <Prose>
        <p>
          The story gives a different name to each part of the system. This helps us
          talk about the brain, the bodies, and the computer without assuming that any
          one of them must be Dennett.
        </p>
        <p>
          Select each character below. Focus on what it is and why it matters. You do
          not need to memorize where the names came from.
        </p>
      </Prose>

      <Stage
        label="Try it"
        title="Meet the five characters"
        aside={
          <p className="text-xs leading-relaxed text-slate-500">
            Select every character once. “Dennett” is the person whose identity is in
            question, not the name of a machine part.
          </p>
        }
      >
        <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
          <div
            aria-label="Characters"
            className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible"
          >
            {CHARACTERS.map((c) => {
              const isOn = c.id === selected
              return (
                <button
                  key={c.id}
                  aria-pressed={isOn}
                  onClick={() => setSelected(c.id)}
                  className={cn(
                    'flex shrink-0 items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors lg:w-full',
                    isOn
                      ? 'bg-slate-100/[0.05]'
                      : 'border-slate-400/15 hover:border-slate-300/30 hover:bg-slate-100/[0.03]',
                  )}
                  style={isOn ? { borderColor: `${c.color}66`, background: `${c.color}12` } : undefined}
                >
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border text-sm font-semibold"
                    style={{
                      color: c.color,
                      borderColor: `${c.color}55`,
                      background: `${c.color}12`,
                    }}
                  >
                    {c.name[0]}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-slate-200">
                      {c.name}
                    </span>
                    <span className="block text-[0.7rem] text-slate-500">{c.role}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <motion.div
            key={selected}
            initial={animated ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-xl border border-slate-400/15 bg-slate-950/40 p-5"
          >
            <div className="mb-4 flex items-start gap-4">
              <div className="shrink-0">
                <CharacterArt id={active.id} animated={animated} />
              </div>
              <div className="min-w-0">
                <h4
                  className="font-[family-name:--font-display] text-2xl"
                  style={{ color: active.color }}
                >
                  {active.name}
                </h4>
                <p className="mt-0.5 text-sm text-slate-400">{active.role}</p>
                <div className="mt-2.5">
                  <Pill color={active.color}>
                    {active.kind === 'person' ? 'Not a component' : active.kind}
                  </Pill>
                </div>
              </div>
            </div>

            <dl className="space-y-4 text-sm leading-relaxed">
              <div>
                <dt className="mb-1 text-[0.65rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  What it is
                </dt>
                <dd className="text-slate-300">{active.summary}</dd>
              </div>
              <div>
                <dt className="mb-1 text-[0.65rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  Why it matters
                </dt>
                <dd className="text-slate-300">{active.significance}</dd>
              </div>
              <div>
                <dt className="mb-1 text-[0.65rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  Where the name comes from
                </dt>
                <dd className="text-slate-400">{active.nameOrigin}</dd>
              </div>
              <div>
                <dt className="mb-2 text-[0.65rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  Connections
                </dt>
                <dd>
                  <ul className="space-y-2">
                    {active.links.map((l) => {
                      const target = CHARACTERS_BY_ID[l.to]
                      return (
                        <li key={l.to} className="flex items-start gap-2.5">
                          <button
                            onClick={() => setSelected(l.to)}
                            className="mt-px shrink-0 rounded px-1.5 py-0.5 text-[0.7rem] font-semibold tracking-wide transition-opacity hover:opacity-80"
                            style={{ color: target.color, background: `${target.color}14` }}
                          >
                            {target.name}
                          </button>
                          <span className="text-xs leading-relaxed text-slate-400">
                            {l.note}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="mb-1 text-[0.65rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  First appears
                </dt>
                <dd className="text-slate-400">{active.appearsIn}</dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </Stage>

      <Callout kind="warning" title="Keep this distinction in mind">
        <p>
          Yorick, Hamlet, Fortinbras, and Hubert name parts of the setup. “Dennett”
          names the person we are trying to understand. The story does not begin by
          deciding which part, if any, is the person.
        </p>
      </Callout>

      <PredictionBlock
        id="ch1-which-is-dennett"
        kind="philosophical"
        question="Before the operation, what do you think makes Dennett the same person?"
        options={[
          { id: 'yorick', label: 'Yorick — the brain. That is where the thinking happens.' },
          { id: 'hamlet', label: 'Hamlet — the body. That is the human being people meet.' },
          { id: 'both', label: 'The brain and body together, as a functioning whole.' },
          { id: 'neither', label: 'None of them. The person is something those parts constitute, not one of them.' },
        ]}
        reveal={
          <>
            <p>
              Keep your answer in mind. The next chapters separate the brain and body,
              replace the body, and copy the brain’s processing. You can then see
              whether your answer still works.
            </p>
          </>
        }
        significance={
          <p>
            Your first answer gives you a clear starting point. There is no single
            answer marked correct here.
          </p>
        }
      />
    </div>
  )
}
