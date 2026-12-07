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
          Dennett’s essay opens with a Pentagon recruitment pitch and ends with somebody
          else finishing his sentence. Between those two points he takes the apparatus
          of a person apart piece by piece, and the first thing he does — the move the
          whole argument rests on — is give each piece a name.
        </p>
        <p>
          This matters more than it looks. Once the brain is called <em>Yorick</em> and
          the body is called <em>Hamlet</em>, you can ask out loud which one is Dennett,
          and discover that you do not know. The names are borrowed from{' '}
          <em>Hamlet</em>: Yorick is the skull in the graveyard, Fortinbras is the
          outsider who inherits the kingdom, and Rosencrantz and Guildenstern are the
          two interchangeable spares. Hubert is the only name that comes from outside
          the play, which quietly marks it as the one thing in the system that was not
          part of the original cast.
        </p>
      </Prose>

      <Stage
        label="Interactive"
        title="The cast"
        aside={
          <p className="text-xs leading-relaxed text-slate-500">
            Four of these are objects you could put in a crate and ship. The fifth is
            not. Keeping that distinction visible is the single most useful habit for
            reading this essay.
          </p>
        }
      >
        <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
          <div
            role="tablist"
            aria-label="Characters"
            aria-orientation="vertical"
            className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible"
          >
            {CHARACTERS.map((c) => {
              const isOn = c.id === selected
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={isOn}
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

      <Callout kind="warning" title="The distinction to hold onto">
        <p>
          Yorick, Hamlet, Fortinbras and Hubert are all <em>things</em>. Dennett is a{' '}
          <em>person</em>. A great deal of confusion about this essay comes from quietly
          assuming that the person just is one of the things, and then being surprised
          when the essay refuses to say which.
        </p>
      </Callout>

      <PredictionBlock
        id="ch1-which-is-dennett"
        kind="philosophical"
        question="Before anything has been taken apart: if you had to point at one of these and say “that is Dennett”, which would you pick?"
        options={[
          { id: 'yorick', label: 'Yorick — the brain. That is where the thinking happens.' },
          { id: 'hamlet', label: 'Hamlet — the body. That is the human being people meet.' },
          { id: 'both', label: 'The brain and body together, as a functioning whole.' },
          { id: 'neither', label: 'None of them. The person is something those parts constitute, not one of them.' },
        ]}
        reveal={
          <>
            <p>
              Hold your answer. Over the next six chapters the essay will separate the
              brain from the body, destroy the body, supply a new one, duplicate the
              brain, and finally run two copies at once. Each step is designed to make
              one of these answers harder to keep.
            </p>
            <p>
              The “brain and body together” answer is the one that disappears earliest:
              by the end of the next chapter they are in different states.
            </p>
          </>
        }
        significance={
          <p>
            A criterion of personal identity has to survive the cases, not just the easy
            case. Writing your answer down now means you will be able to tell, later,
            whether you changed your mind because of an argument or because of the
            order in which things were presented to you.
          </p>
        }
      />
    </div>
  )
}
