import {
  CHANNEL_LABEL,
  PROCESSOR_META,
  type ProcessorReport,
  type SimulationState,
  type SystemReport,
} from '../../sim/model'
import { cn } from '../../lib/cn'

function ProcessorCard({
  p,
  isActive,
  concealed,
}: {
  p: ProcessorReport
  isActive: boolean
  concealed: boolean
}) {
  const meta = PROCESSOR_META[p.id]
  const showControl = !concealed

  return (
    <div
      className={cn(
        'rounded-xl border p-4 transition-colors',
        showControl && isActive
          ? 'bg-slate-100/[0.04]'
          : 'border-slate-400/15 bg-slate-100/[0.015]',
      )}
      style={
        showControl && isActive
          ? { borderColor: `${meta.color}66`, background: `${meta.color}0f` }
          : undefined
      }
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span
          className="text-sm font-semibold tracking-[0.1em] uppercase"
          style={{ color: p.powered ? meta.color : '#64748b' }}
        >
          {p.name}
        </span>
        {showControl ? (
          <span
            className={cn(
              'rounded border px-1.5 py-0.5 text-[0.6rem] font-semibold tracking-[0.1em] uppercase',
              p.hasControl
                ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
                : 'border-slate-500/35 bg-slate-500/10 text-slate-400',
            )}
          >
            {p.hasControl ? 'In control' : 'No control'}
          </span>
        ) : (
          <span className="rounded border border-slate-500/35 bg-slate-500/10 px-1.5 py-0.5 text-[0.6rem] font-semibold tracking-[0.1em] text-slate-400 uppercase">
            Concealed
          </span>
        )}
      </div>

      <dl className="space-y-2.5 text-xs leading-relaxed">
        <div>
          <dt className="text-slate-500">Receiving</dt>
          <dd className="text-slate-300">
            {p.receiving.length
              ? p.receiving.map((c) => CHANNEL_LABEL[c]).join(', ')
              : 'nothing'}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Intends</dt>
          <dd className="text-slate-300">{p.intention}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Executing</dt>
          <dd className="text-slate-300">
            {showControl
              ? p.driving.length
                ? p.driving.map((c) => CHANNEL_LABEL[c]).join(', ')
                : 'nothing — output goes nowhere'
              : 'hidden while the switch is concealed'}
          </dd>
        </div>
      </dl>
    </div>
  )
}

export function SystemReadout({
  state,
  report,
  className,
}: {
  state: SimulationState
  report: SystemReport
  className?: string
}) {
  const concealed = report.concealed
  const visible = report.processors.filter(
    (p) => p.id === 'yorick' || state.hubertRevealed,
  )

  return (
    <div className={cn('space-y-4', className)}>
      <div>
        <h3 className="text-[0.7rem] font-semibold tracking-[0.2em] text-cyan-300/70 uppercase">
          {report.headline}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{report.detail}</p>
      </div>

      <div
        className={cn(
          'grid gap-3',
          visible.length > 1 ? 'sm:grid-cols-2' : 'sm:grid-cols-1',
        )}
      >
        {visible.map((p) => (
          <ProcessorCard
            key={p.id}
            p={p}
            isActive={state.activeProcessor === p.id}
            concealed={concealed}
          />
        ))}
      </div>

      <div className="rounded-xl border border-slate-400/15 bg-slate-950/40 p-4">
        <p className="mb-1.5 text-[0.65rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
          What the body does
        </p>
        <p className="text-sm leading-relaxed text-slate-300">{report.bodyAction}</p>
      </div>

      {report.conflict && (
        <div className="rounded-xl border border-rose-400/30 bg-rose-500/[0.07] p-4">
          <p className="mb-1.5 text-[0.65rem] font-semibold tracking-[0.16em] text-rose-300 uppercase">
            Conflict
          </p>
          <p className="text-sm leading-relaxed text-slate-300">{report.conflict}</p>
        </div>
      )}
    </div>
  )
}
