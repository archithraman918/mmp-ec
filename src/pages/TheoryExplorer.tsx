import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  SCENARIOS,
  THEORIES,
  THEORIES_BY_ID,
  VERDICT_META,
} from '../data/theories'
import { Button, Callout, ChoiceGroup, Panel, Pill, SectionHeading } from '../components/ui/primitives'
import { useMotionEnabled } from '../state/progress'
import { cn } from '../lib/cn'

export default function TheoryExplorer() {
  const animated = useMotionEnabled()
  const [theoryId, setTheoryId] = useState('psychological')
  const [scenarioId, setScenarioId] = useState('new-body')
  const [prediction, setPrediction] = useState<string>()
  const [revealed, setRevealed] = useState(false)

  const theory = THEORIES_BY_ID[theoryId]
  const scenario = SCENARIOS.find((s) => s.id === scenarioId)!
  const verdict = theory.scenarios[scenarioId]
  const vMeta = VERDICT_META[verdict.verdict]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading
        eyebrow="Compare ideas"
        title="What Does Each View Say?"
        lede="Choose a story event, choose a view, make a prediction, and then reveal its answer."
      />

      <Panel className="mb-5 p-5 sm:p-6">
        <p className="text-sm font-semibold text-cyan-100">1 · Choose a story event</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SCENARIOS.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setScenarioId(item.id)
                setPrediction(undefined)
                setRevealed(false)
              }}
              aria-pressed={scenarioId === item.id}
              className={cn(
                'rounded-lg border px-3 py-2 text-sm',
                scenarioId === item.id
                  ? 'border-cyan-400/50 bg-cyan-400/10 text-cyan-100'
                  : 'border-slate-400/20 text-slate-300',
              )}
            >
              {item.label}{item.hypothetical ? ' (hypothetical)' : ''}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{scenario.description}</p>
      </Panel>

      <p className="mb-2 text-sm font-semibold text-cyan-100">2 · Choose a view</p>
      {/* Theory selector */}
      <div
        aria-label="Theories of personal identity"
        className="mb-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {THEORIES.map((t) => {
          const on = t.id === theoryId
          return (
            <button
              key={t.id}
              aria-pressed={on}
              onClick={() => {
                setTheoryId(t.id)
                setPrediction(undefined)
                setRevealed(false)
              }}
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

      <Panel className="mb-6 p-5 sm:p-6">
        <p className="mb-3 text-sm font-semibold text-cyan-100">
          3 · What do you think {theory.name.toLowerCase()} will say?
        </p>
        <ChoiceGroup
          name={`Prediction for ${theory.name}`}
          value={prediction}
          onChange={setPrediction}
          disabled={revealed}
          options={[
            { id: 'survives', label: 'The person survives.' },
            { id: 'ends', label: 'The person does not survive.' },
            { id: 'unclear', label: 'The view cannot give a clear answer.' },
            { id: 'silent', label: 'This view does not answer a personal-identity question.' },
          ]}
        />
        <Button
          className="mt-4"
          variant="primary"
          disabled={!prediction}
          onClick={() => setRevealed(true)}
        >
          Reveal this view’s answer
        </Button>
      </Panel>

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
          <Panel className="p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-medium text-slate-100">{scenario.label}</h3>
              {scenario.hypothetical && <Pill color="#f0abfc">Not in the essay</Pill>}
            </div>
            <p className="text-sm leading-relaxed text-slate-400">{scenario.description}</p>

            {revealed ? <motion.div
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
            </motion.div> : (
              <div className="mt-5 rounded-xl border border-slate-400/20 p-4 text-sm text-slate-400">
                Make a prediction above to reveal the answer.
              </div>
            )}

            <Link
              to={`/lab?preset=${scenario.preset}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-cyan-300/90 underline decoration-cyan-500/40 underline-offset-4 transition-colors hover:text-cyan-200"
            >
              Set the laboratory to this scenario →
            </Link>
          </Panel>

          {/* Comparison grid */}
          <details className="glass overflow-hidden rounded-2xl">
            <summary className="cursor-pointer px-5 py-4 text-sm font-medium text-slate-200">
              Compare all views and cases
            </summary>
          <Panel className="overflow-hidden rounded-none border-x-0 border-b-0">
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
          </details>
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
        <Callout kind="source" title="What the essay leaves open">
          <p>
            Dennett does not choose a winner. The cases put pressure on bodily, brain,
            and psychological continuity in different ways. Functionalism explains how
            mental states might be realized, but it does not decide personal identity.
          </p>
        </Callout>
      </div>
    </div>
  )
}
