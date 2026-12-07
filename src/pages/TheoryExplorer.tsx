import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  SCENARIOS,
  THEORIES,
  THEORIES_BY_ID,
  VERDICT_META,
} from '../data/theories'
import { Callout, Panel, Pill, SectionHeading } from '../components/ui/primitives'
import { useMotionEnabled } from '../state/progress'
import { cn } from '../lib/cn'

export default function TheoryExplorer() {
  const animated = useMotionEnabled()
  const [theoryId, setTheoryId] = useState('psychological')
  const [scenarioId, setScenarioId] = useState('new-body')

  const theory = THEORIES_BY_ID[theoryId]
  const scenario = SCENARIOS.find((s) => s.id === scenarioId)!
  const verdict = theory.scenarios[scenarioId]
  const vMeta = VERDICT_META[verdict.verdict]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading
        eyebrow="Four criteria, five scenarios"
        title="Theory Explorer"
        lede="Pick a theory of personal identity and a point in the story, and see what that theory is committed to saying. None of these is the right answer; each is a different bet about what a person fundamentally is, and each pays off in some cases and goes badly wrong in others."
      />

      {/* Theory selector */}
      <div
        role="tablist"
        aria-label="Theories of personal identity"
        className="mb-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {THEORIES.map((t) => {
          const on = t.id === theoryId
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={on}
              onClick={() => setTheoryId(t.id)}
              className={cn(
                'rounded-xl border p-4 text-left transition-colors',
                on ? '' : 'border-slate-400/15 hover:border-slate-300/30 hover:bg-slate-100/[0.03]',
              )}
              style={on ? { borderColor: `${t.color}77`, background: `${t.color}14` } : undefined}
            >
              <span
                className="block text-sm font-semibold"
                style={{ color: on ? t.color : '#cbd5e1' }}
              >
                {t.name}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-400">
                {t.oneLine}
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.25fr]">
        {/* ----- Theory detail ----- */}
        <Panel className="min-w-0 p-5 sm:p-6">
          <h2
            className="font-[family-name:--font-display] text-2xl"
            style={{ color: theory.color }}
          >
            {theory.name}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{theory.definition}</p>
          <p className="mt-3 rounded-xl border border-slate-400/15 bg-slate-950/40 p-3.5 text-sm leading-relaxed text-slate-400">
            <span className="mb-1 block text-[0.62rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
              Put plainly
            </span>
            {theory.plainEnglish}
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <p className="mb-2 text-[0.64rem] font-semibold tracking-[0.16em] text-emerald-300/80 uppercase">
                What it explains well
              </p>
              <ul className="space-y-1.5">
                {theory.helps.map((h) => (
                  <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                    <span aria-hidden className="mt-0.5 shrink-0 text-emerald-400">
                      ✓
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-[0.64rem] font-semibold tracking-[0.16em] text-rose-300/80 uppercase">
                What stays difficult
              </p>
              <ul className="space-y-1.5">
                {theory.struggles.map((h) => (
                  <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                    <span aria-hidden className="mt-0.5 shrink-0 text-rose-400">
                      ✕
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {theory.caution && (
            <div className="mt-5">
              <Callout kind="warning" title="Worth saying out loud">
                <p>{theory.caution}</p>
              </Callout>
            </div>
          )}
        </Panel>

        {/* ----- Scenario detail ----- */}
        <div className="min-w-0 space-y-4">
          <div
            role="tablist"
            aria-label="Scenarios"
            className="flex flex-wrap gap-1.5"
          >
            {SCENARIOS.map((s) => {
              const on = s.id === scenarioId
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setScenarioId(s.id)}
                  className={cn(
                    'rounded-lg border px-3 py-2 text-xs font-medium transition-colors',
                    on
                      ? 'border-cyan-400/50 bg-cyan-400/12 text-cyan-100'
                      : 'border-slate-400/15 text-slate-400 hover:border-slate-300/30 hover:text-slate-200',
                  )}
                >
                  {s.label}
                  {s.hypothetical && (
                    <span className="ml-1.5 text-[0.62rem] text-fuchsia-300">hyp.</span>
                  )}
                </button>
              )
            })}
          </div>

          <Panel className="p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-medium text-slate-100">{scenario.label}</h3>
              {scenario.hypothetical && <Pill color="#f0abfc">Not in the essay</Pill>}
            </div>
            <p className="text-sm leading-relaxed text-slate-400">{scenario.description}</p>

            <motion.div
              key={`${theoryId}-${scenarioId}`}
              initial={animated ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-5 rounded-xl border p-4"
              style={{ borderColor: `${vMeta.color}44`, background: `${vMeta.color}0d` }}
            >
              <div className="mb-2.5 flex flex-wrap items-center gap-2">
                <span
                  className="text-[0.64rem] font-semibold tracking-[0.16em] uppercase"
                  style={{ color: vMeta.color }}
                >
                  {vMeta.label}
                </span>
                <span className="text-[0.64rem] text-slate-500">
                  according to {theory.name.toLowerCase()}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">{verdict.text}</p>
            </motion.div>

            <Link
              to={`/lab?preset=${scenario.preset}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-cyan-300/90 underline decoration-cyan-500/40 underline-offset-4 transition-colors hover:text-cyan-200"
            >
              Set the laboratory to this scenario →
            </Link>
          </Panel>

          {/* Comparison grid */}
          <Panel className="overflow-hidden">
            <div className="border-b border-slate-400/12 px-5 py-3.5">
              <h3 className="text-sm font-medium text-slate-200">
                All four theories, all five scenarios
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Select any cell to read the verdict in full.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead>
                  <tr className="text-slate-500">
                    <th scope="col" className="px-4 py-2.5 font-medium">
                      Scenario
                    </th>
                    {THEORIES.map((t) => (
                      <th key={t.id} scope="col" className="px-2 py-2.5 font-medium">
                        <span style={{ color: t.color }}>{t.name}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-400/10">
                  {SCENARIOS.map((s) => (
                    <tr key={s.id}>
                      <th
                        scope="row"
                        className="px-4 py-2.5 font-medium whitespace-nowrap text-slate-300"
                      >
                        {s.label}
                        {s.hypothetical && (
                          <span className="ml-1.5 text-[0.6rem] text-fuchsia-300">hyp.</span>
                        )}
                      </th>
                      {THEORIES.map((t) => {
                        const v = t.scenarios[s.id]
                        const m = VERDICT_META[v.verdict]
                        const selected = t.id === theoryId && s.id === scenarioId
                        return (
                          <td key={t.id} className="px-2 py-2">
                            <button
                              onClick={() => {
                                setTheoryId(t.id)
                                setScenarioId(s.id)
                              }}
                              className={cn(
                                'w-full rounded-lg border px-2 py-1.5 text-[0.66rem] font-medium transition-colors',
                                selected ? 'ring-1 ring-slate-300/40' : '',
                              )}
                              style={{
                                borderColor: `${m.color}44`,
                                background: `${m.color}12`,
                                color: m.color,
                              }}
                            >
                              {m.label.replace('Person ', '').replace('Theory says ', '')}
                            </button>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Callout kind="note" title="Numerical versus qualitative identity">
          <p>
            Almost every disagreement in this table traces back to one distinction.{' '}
            <em>Numerical</em> identity is being one and the same thing. <em>Qualitative</em>{' '}
            identity is being exactly alike. Two things can be perfectly alike and still
            be two, which is why a perfect duplicate is a problem for theories of
            identity rather than a solution to them.
          </p>
        </Callout>
        <Callout kind="source" title="Where the essay actually lands">
          <p>
            Nowhere, deliberately. Dennett refutes bodily continuity, finds brain
            continuity impossible to feel and then impossible to detect, lets
            psychological continuity split in two, and never claims functionalism
            settles the question. The value of the table above is not in finding the
            winning column; it is in seeing exactly what each column would have to
            explain away.
          </p>
        </Callout>
      </div>
    </div>
  )
}
