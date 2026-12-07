import { useEffect, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SystemDiagram } from '../components/viz/SystemDiagram'
import { SystemReadout } from '../components/viz/SystemReadout'
import { FirstPersonView } from '../components/viz/FirstPersonView'
import {
  Button,
  Callout,
  Panel,
  Pill,
  SectionHeading,
  Toggle,
} from '../components/ui/primitives'
import { useMotionEnabled } from '../state/progress'
import { useSim } from '../sim/context'
import {
  BODY_META,
  CHANNEL_LABEL,
  MOTOR_CHANNELS,
  PRESETS,
  PROCESSOR_META,
  SENSORY_CHANNELS,
  type BodyId,
} from '../sim/model'
import { cn } from '../lib/cn'

function ControlGroup({
  title,
  hint,
  children,
}: {
  title: string
  hint?: string
  children: ReactNode
}) {
  return (
    <div className="border-t border-slate-400/12 px-4 py-4 first:border-t-0">
      <p className="mb-1 text-[0.64rem] font-semibold tracking-[0.18em] text-slate-500 uppercase">
        {title}
      </p>
      {hint && <p className="mb-3 text-xs leading-relaxed text-slate-500">{hint}</p>}
      <div className={hint ? '' : 'mt-2.5'}>{children}</div>
    </div>
  )
}

export default function IdentityLab() {
  const animated = useMotionEnabled()
  const { state, report, patch, applyPreset, flipSwitch, toggleChannel, reset } = useSim()
  const [params, setParams] = useSearchParams()

  // Story Mode can deep-link into a specific configuration.
  const requested = params.get('preset')
  useEffect(() => {
    if (requested && PRESETS.some((p) => p.id === requested)) {
      applyPreset(requested)
      params.delete('preset')
      setParams(params, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requested])

  const concealed = report.concealed
  const firstPerson = state.perspective === 'first-person'
  const bodies: BodyId[] = ['hamlet', 'fortinbras']
  const [mission, setMission] = useState<1 | 2 | 3 | null>(null)
  const [missionStartProcessor, setMissionStartProcessor] = useState(state.activeProcessor)

  const startMission = (id: 1 | 2 | 3) => {
    setMission(id)
    if (id === 1) {
      applyPreset('extracted')
      patch({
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
    if (id === 2) {
      applyPreset('hubert-parallel')
      patch({
        hubertRevealed: true,
        hubertRunning: true,
        sensoryToYorick: true,
        sensoryToHubert: false,
        switchLabelled: true,
      })
    }
    if (id === 3) {
      applyPreset('hubert-parallel')
      patch({
        hubertRevealed: true,
        hubertRunning: true,
        switchLabelled: false,
      })
      setMissionStartProcessor('yorick')
    }
  }

  const missionComplete =
    mission === 1
      ? state.channels.vision && !state.motorEnabled
      : mission === 2
        ? state.sensoryToYorick && state.sensoryToHubert && state.hubertRunning
        : mission === 3
          ? report.concealed && state.activeProcessor !== missionStartProcessor
          : false

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading
        eyebrow="Sandbox"
        title="Identity Laboratory"
        lede="Start with a guided challenge. Every switch updates the picture and the written result at the same time."
      />

      <Panel className="mb-6 p-5 sm:p-6">
        <div className="mb-4">
          <Pill color="#22d3ee">Start here</Pill>
          <h2 className="mt-3 text-xl font-medium text-slate-100">Try three short challenges</h2>
          <p className="mt-1 text-sm text-slate-400">
            Select a challenge, follow its instruction, and watch the result below.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {[
            {
              id: 1 as const,
              title: 'See without moving',
              instruction: 'Keep vision working while all movement is blocked.',
            },
            {
              id: 2 as const,
              title: 'Same input, one controller',
              instruction: 'Send sensory input to both processors. Only one should move the body.',
            },
            {
              id: 3 as const,
              title: 'The hidden switch',
              instruction: 'Hide the switch label, then flip the master switch.',
            },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => startMission(item.id)}
              aria-pressed={mission === item.id}
              className={cn(
                'rounded-xl border p-4 text-left transition-colors',
                mission === item.id
                  ? 'border-cyan-400/50 bg-cyan-400/10'
                  : 'border-slate-400/20 bg-slate-950/25 hover:border-slate-300/40',
              )}
            >
              <span className="text-sm font-semibold text-slate-100">
                {item.id}. {item.title}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-400">
                {item.instruction}
              </span>
            </button>
          ))}
        </div>
        {mission && (
          <div
            aria-live="polite"
            className={cn(
              'mt-4 rounded-xl border p-3 text-sm',
              missionComplete
                ? 'border-emerald-400/35 bg-emerald-400/[0.08] text-emerald-100'
                : 'border-amber-400/30 bg-amber-400/[0.06] text-amber-100',
            )}
          >
            {missionComplete
              ? 'Challenge complete. Check the diagram and result to see why it worked.'
              : mission === 3
                ? 'Now use “Flip master switch” in the Processor controls.'
                : 'The starting setup is ready. Change the controls if you want to test it.'}
          </div>
        )}
      </Panel>

      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        {/* ------------------------- Controls ------------------------- */}
        <div className="order-2 xl:order-1 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:self-start xl:overflow-y-auto">
          <Panel className="overflow-hidden">
            <ControlGroup title="1 · Start with a scene" hint="Choose a ready-made setup from the story.">
              <div className="space-y-1.5">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => applyPreset(p.id)}
                    className="w-full rounded-lg border border-slate-400/15 px-3 py-2 text-left transition-colors hover:border-slate-300/35 hover:bg-slate-100/[0.04]"
                  >
                    <span className="block text-xs font-medium text-slate-200">
                      {p.label}
                    </span>
                    <span className="mt-0.5 block text-[0.68rem] leading-relaxed text-slate-500">
                      {p.blurb}
                    </span>
                  </button>
                ))}
              </div>
            </ControlGroup>

            <ControlGroup title="2 · Processor controls">
              <Toggle
                checked={state.hubertRevealed}
                onChange={(v) =>
                  patch({
                    hubertRevealed: v,
                    hubertRunning: v ? state.hubertRunning : false,
                    activeProcessor: v ? state.activeProcessor : 'yorick',
                    secondBodyConnected: v ? state.secondBodyConnected : false,
                  })
                }
                label="Hubert exists in this scene"
                accent={PROCESSOR_META.hubert.color}
              />
              <Toggle
                checked={state.hubertRunning}
                onChange={(v) => patch({ hubertRunning: v })}
                disabled={!state.hubertRevealed}
                label="Hubert powered"
                accent={PROCESSOR_META.hubert.color}
              />
            </ControlGroup>

            <ControlGroup
              title="3 · Choose who controls the body"
              hint="The selected processor sends commands to the muscles."
            >
              <div className="mb-3 grid grid-cols-2 gap-2" role="group" aria-label="Active processor">
                {(['yorick', 'hubert'] as const).map((pid) => {
                  const on = state.activeProcessor === pid
                  const disabled = pid === 'hubert' && !state.hubertRunning
                  return (
                    <button
                      key={pid}
                      disabled={disabled}
                      onClick={() => patch({ activeProcessor: pid })}
                      aria-pressed={on}
                      className={cn(
                        'rounded-lg border px-3 py-2.5 text-xs font-semibold tracking-wide transition-colors disabled:cursor-not-allowed disabled:opacity-35',
                        on ? '' : 'border-slate-400/20 text-slate-400 hover:border-slate-300/35',
                      )}
                      style={
                        on
                          ? {
                              borderColor: concealed ? '#94a3b8aa' : `${PROCESSOR_META[pid].color}88`,
                              background: concealed ? '#94a3b81a' : `${PROCESSOR_META[pid].color}1f`,
                              color: concealed ? '#cbd5e1' : PROCESSOR_META[pid].color,
                            }
                          : undefined
                      }
                    >
                      {concealed ? (on ? 'Selected' : 'Other') : PROCESSOR_META[pid].name}
                    </button>
                  )
                })}
              </div>
              <Button
                className="w-full"
                onClick={flipSwitch}
                disabled={!state.hubertRunning || state.secondBodyConnected}
              >
                {state.secondBodyConnected ? 'Fixed while two bodies are connected' : 'Flip master switch'}
              </Button>
              <div className="mt-2">
                <Toggle
                  checked={!state.switchLabelled}
                  onChange={(v) => patch({ switchLabelled: !v })}
                  label="Conceal which processor is selected"
                  description="Dennett leaves the switch positions unmarked on purpose."
                  accent="#a78bfa"
                />
              </div>
            </ControlGroup>

            <ControlGroup title="4 · Choose the body">
              <div className="mb-2 grid grid-cols-3 gap-2" role="group" aria-label="Connected body">
                {bodies.map((b) => {
                  const on = state.connectedBody === b
                  return (
                    <button
                      key={b}
                      onClick={() => patch({ connectedBody: b })}
                      aria-pressed={on}
                      className={cn(
                        'rounded-lg border px-2 py-2.5 text-xs font-semibold transition-colors',
                        on ? '' : 'border-slate-400/20 text-slate-400 hover:border-slate-300/35',
                      )}
                      style={
                        on
                          ? {
                              borderColor: `${BODY_META[b].color}88`,
                              background: `${BODY_META[b].color}1f`,
                              color: BODY_META[b].color,
                            }
                          : undefined
                      }
                    >
                      {BODY_META[b].name}
                    </button>
                  )
                })}
                <button
                  onClick={() => patch({ connectedBody: null })}
                  aria-pressed={state.connectedBody === null}
                  className={cn(
                    'rounded-lg border px-2 py-2.5 text-xs font-semibold transition-colors',
                    state.connectedBody === null
                      ? 'border-slate-300/50 bg-slate-100/10 text-slate-200'
                      : 'border-slate-400/20 text-slate-400 hover:border-slate-300/35',
                  )}
                >
                  None
                </button>
              </div>
            </ControlGroup>

            <ControlGroup
              title="5 · Choose what can be sensed"
              hint="These signals travel from the body to the processor."
            >
              {SENSORY_CHANNELS.map((c) => (
                <Toggle
                  key={c}
                  checked={state.channels[c]}
                  onChange={() => toggleChannel(c)}
                  label={CHANNEL_LABEL[c]}
                  accent="#34d399"
                />
              ))}
              <div className="mt-2 border-t border-slate-400/10 pt-2">
                <Toggle
                  checked={state.sensoryToYorick}
                  onChange={(v) => patch({ sensoryToYorick: v })}
                  label="Route input to Yorick"
                  accent={PROCESSOR_META.yorick.color}
                />
                <Toggle
                  checked={state.sensoryToHubert}
                  onChange={(v) => patch({ sensoryToHubert: v })}
                  disabled={!state.hubertRunning}
                  label="Route input to Hubert"
                  accent={PROCESSOR_META.hubert.color}
                />
              </div>
            </ControlGroup>

            <ControlGroup
              title="6 · Choose what can move"
              hint="These signals travel from the selected processor to the body."
            >
              {MOTOR_CHANNELS.map((c) => (
                <Toggle
                  key={c}
                  checked={state.channels[c]}
                  onChange={() => toggleChannel(c)}
                  label={CHANNEL_LABEL[c]}
                  accent="#f472b6"
                />
              ))}
              <div className="mt-2 border-t border-slate-400/10 pt-2">
                <Toggle
                  checked={state.motorEnabled}
                  onChange={(v) => patch({ motorEnabled: v })}
                  label="Motor output enabled"
                  description="The vat's output transmitter switch."
                  accent="#f472b6"
                />
              </div>
            </ControlGroup>

            <details className="border-t border-slate-400/12">
              <summary className="cursor-pointer px-4 py-4 text-sm font-medium text-slate-200">
                More controls
                <span className="ml-2 text-xs font-normal text-slate-400">
                  synchrony, viewpoint, and hypothetical
                </span>
              </summary>
            <ControlGroup title="How similar are the processors?">
              <Toggle
                checked={state.synchronized}
                onChange={(v) => patch({ synchronized: v, divergence: v ? 0 : 0.5 })}
                disabled={!state.hubertRunning}
                label="Processors synchronised"
                accent="#22d3ee"
              />
              <label className="mt-2 block px-3">
                <span className="mb-1.5 flex items-center justify-between text-xs text-slate-400">
                  <span>Divergence</span>
                  <span className="font-[family-name:--font-mono] text-slate-500">
                    {Math.round((state.synchronized ? 0 : state.divergence) * 100)}%
                  </span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  disabled={!state.hubertRunning}
                  value={state.synchronized ? 0 : state.divergence}
                  onChange={(e) => {
                    const v = Number(e.target.value)
                    patch({ divergence: v, synchronized: v <= 0.001 })
                  }}
                  className="w-full accent-rose-400 disabled:opacity-35"
                />
              </label>
            </ControlGroup>

            <ControlGroup title="Perspective">
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Perspective">
                {(['external', 'first-person'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => patch({ perspective: p })}
                    aria-pressed={state.perspective === p}
                    className={cn(
                      'rounded-lg border px-2 py-2.5 text-xs font-semibold transition-colors',
                      state.perspective === p
                        ? 'border-cyan-400/60 bg-cyan-400/12 text-cyan-200'
                        : 'border-slate-400/20 text-slate-400 hover:border-slate-300/35',
                    )}
                  >
                    {p === 'external' ? 'External' : 'First person'}
                  </button>
                ))}
              </div>
            </ControlGroup>

            <ControlGroup
              title="Hypothetical extension"
              hint="Not an event in the essay. Marked separately everywhere it appears."
            >
              <Toggle
                checked={state.secondBodyConnected}
                onChange={(v) =>
                  patch({
                    secondBodyConnected: v,
                    secondBodyProcessor: v
                      ? state.activeProcessor === 'yorick'
                        ? 'hubert'
                        : 'yorick'
                      : null,
                    synchronized: v ? false : state.synchronized,
                    divergence: v ? 1 : state.divergence,
                  })
                }
                disabled={!state.hubertRunning}
                label="Wire the spare processor to Rosencrantz"
                accent={BODY_META.rosencrantz.color}
              />
            </ControlGroup>

            <ControlGroup title="Reset">
              <Button variant="ghost" className="w-full" onClick={reset}>
                Reset the apparatus
              </Button>
            </ControlGroup>
            </details>
          </Panel>
        </div>

        {/* ------------------------- Visualisation ------------------------- */}
        <div className="order-1 min-w-0 space-y-6 xl:order-2">
          <Panel className="p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Pill color="#22d3ee">{report.headline}</Pill>
              {state.secondBodyConnected && <Pill color="#f472b6">Hypothetical</Pill>}
              {concealed && <Pill>Switch concealed</Pill>}
            </div>
            {firstPerson ? (
              <FirstPersonView
                scene={state.connectedBody === 'hamlet' ? 'tunnel' : 'auditorium'}
                state={state}
                report={report}
                animated={animated}
                processorId={state.activeProcessor}
              />
            ) : (
              <SystemDiagram state={state} report={report} animated={animated} />
            )}
            <div className="sr-only" aria-live="polite">
              {report.headline}. {report.detail} {report.bodyAction}
            </div>
          </Panel>

          <div className="grid gap-6 lg:grid-cols-2">
            <Panel className="p-5">
              <SystemReadout state={state} report={report} />
            </Panel>

            <div className="space-y-6">
              <Panel className="p-5">
                <h3 className="mb-3 text-[0.7rem] font-semibold tracking-[0.2em] text-violet-300/70 uppercase">
                  Received versus executed
                </h3>
                <p className="mb-4 text-xs leading-relaxed text-slate-500">
                  The left column is what reaches each processor. The right column is
                  what the body actually does. When these come apart, you are looking at
                  the gap between experience and agency.
                </p>
                <div className="overflow-hidden rounded-xl border border-slate-400/15">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100/[0.03] text-slate-500">
                      <tr>
                        <th scope="col" className="px-3 py-2 font-medium">
                          Processor
                        </th>
                        <th scope="col" className="px-3 py-2 font-medium">
                          Receives
                        </th>
                        <th scope="col" className="px-3 py-2 font-medium">
                          Executes
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-400/10">
                      {report.processors
                        .filter((p) => p.id === 'yorick' || state.hubertRevealed)
                        .map((p) => (
                          <tr key={p.id}>
                            <th
                              scope="row"
                              className="px-3 py-2.5 font-semibold"
                              style={{
                                color: concealed
                                  ? '#cbd5e1'
                                  : p.powered
                                    ? PROCESSOR_META[p.id].color
                                    : '#64748b',
                              }}
                            >
                              {concealed
                                ? state.activeProcessor === p.id
                                  ? 'Selected'
                                  : 'Other'
                                : p.name}
                            </th>
                            <td className="px-3 py-2.5 text-slate-300">
                              {p.receiving.length
                                ? p.receiving.map((c) => CHANNEL_LABEL[c]).join(', ')
                                : '—'}
                            </td>
                            <td className="px-3 py-2.5 text-slate-300">
                              {p.driving.length
                                ? p.driving.map((c) => CHANNEL_LABEL[c]).join(', ')
                                : '—'}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </Panel>

              <Callout kind="warning" title="What this simulation is and is not">
                <p>
                  The behaviour here follows the assumptions Dennett’s thought experiment
                  grants — most importantly that a computational duplicate can reproduce
                  a brain’s processing structure and speed. Those are premises, not
                  established facts, and nothing in this model is evidence about real
                  nervous systems or about whether any system is conscious.
                </p>
              </Callout>
            </div>
          </div>

          <Panel className="p-5 sm:p-6">
            <h3 className="mb-4 font-[family-name:--font-display] text-xl">
              Things worth trying
            </h3>
            <ul className="grid gap-3 text-sm leading-relaxed text-slate-400 sm:grid-cols-2">
              <li className="rounded-xl border border-slate-400/15 bg-slate-950/30 p-3.5">
                Conceal the switch, then flip it while synchronised. Try to find any
                readout on this page that tells you which processor is in control. This
                is Dennett’s situation exactly.
              </li>
              <li className="rounded-xl border border-slate-400/15 bg-slate-950/30 p-3.5">
                Route sensory input to both processors, then turn divergence up. Both
                keep receiving the world; only one keeps acting in it.
              </li>
              <li className="rounded-xl border border-slate-400/15 bg-slate-950/30 p-3.5">
                Cut every motor pathway but leave the sensory ones intact. The body
                becomes a camera the person cannot steer — the closest the apparatus
                gets to locked-in syndrome.
              </li>
              <li className="rounded-xl border border-slate-400/15 bg-slate-950/30 p-3.5">
                Disconnect the body entirely while both processors run. Ask yourself
                whether there are now two people in the room, and what in this interface
                could possibly settle it.
              </li>
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  )
}
