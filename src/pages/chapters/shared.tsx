import { useEffect, type ReactNode } from 'react'
import { useSim } from '../../sim/context'
import { cn } from '../../lib/cn'

/** Puts the shared simulation into the configuration this chapter describes. */
export function useChapterPreset(presetId: string) {
  const { applyPreset } = useSim()
  useEffect(() => {
    applyPreset(presetId)
  }, [applyPreset, presetId])
}

export function Prose({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'space-y-4 text-[0.97rem] leading-[1.75] text-slate-300',
        '[&_em]:text-slate-200',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function Stage({
  label,
  title,
  children,
  aside,
}: {
  label: string
  title: string
  children: ReactNode
  aside?: ReactNode
}) {
  return (
    <section className="glass overflow-hidden rounded-2xl">
      <header className="border-b border-slate-400/12 px-5 py-4 sm:px-6">
        <p className="text-[0.64rem] font-semibold tracking-[0.2em] text-cyan-300/70 uppercase">
          {label}
        </p>
        <h3 className="mt-1 text-lg font-medium text-slate-100">{title}</h3>
      </header>
      <div className="p-5 sm:p-6">{children}</div>
      {aside && (
        <div className="border-t border-slate-400/12 bg-slate-950/40 px-5 py-4 sm:px-6">
          {aside}
        </div>
      )}
    </section>
  )
}

/** A labelled on/off indicator used throughout the chapters. */
export function StatusDot({ on, label }: { on: boolean; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
      <span
        className={cn(
          'h-2 w-2 rounded-full',
          on ? 'bg-emerald-400' : 'bg-slate-600',
        )}
      />
      {label}
    </span>
  )
}
