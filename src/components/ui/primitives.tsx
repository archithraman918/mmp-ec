import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

/* ------------------------------------------------------------------ */

export function Panel({
  children,
  className,
  as: As = 'div',
}: {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'aside' | 'article'
}) {
  return (
    <As className={cn('glass rounded-2xl', className)}>{children}</As>
  )
}

/* ------------------------------------------------------------------ */

type ButtonVariant = 'primary' | 'ghost' | 'outline' | 'danger'

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-cyan-400/15 text-cyan-100 border-cyan-400/40 hover:bg-cyan-400/25 hover:border-cyan-300/60',
  ghost:
    'bg-transparent text-slate-300 border-transparent hover:bg-slate-100/5 hover:text-slate-100',
  outline:
    'bg-slate-100/[0.03] text-slate-200 border-slate-400/25 hover:bg-slate-100/[0.08] hover:border-slate-300/40',
  danger:
    'bg-rose-500/10 text-rose-200 border-rose-400/35 hover:bg-rose-500/20',
}

export function Button({
  variant = 'outline',
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      {...rest}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5',
        'text-sm font-medium tracking-wide transition-colors duration-200',
        'disabled:cursor-not-allowed disabled:opacity-40',
        BUTTON_STYLES[variant],
        className,
      )}
    >
      {children}
    </button>
  )
}

/* ------------------------------------------------------------------ */

export function Toggle({
  checked,
  onChange,
  label,
  description,
  accent = '#22d3ee',
  disabled,
}: {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
  description?: string
  accent?: string
  disabled?: boolean
}) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-start gap-3 rounded-xl border border-transparent px-3 py-2.5',
        'transition-colors hover:border-slate-400/15 hover:bg-slate-100/[0.03]',
        disabled && 'cursor-not-allowed opacity-45 hover:border-transparent hover:bg-transparent',
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span
        aria-hidden
        className={cn(
          'relative mt-0.5 h-5 w-9 shrink-0 rounded-full border transition-colors duration-200',
          checked ? 'border-transparent' : 'border-slate-500/50 bg-slate-700/40',
        )}
        style={checked ? { background: accent } : undefined}
      >
        <span
          className={cn(
            'absolute top-0.5 h-3.5 w-3.5 rounded-full bg-slate-950 transition-all duration-200',
            checked ? 'left-[1.1875rem]' : 'left-0.5 bg-slate-300',
          )}
        />
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-slate-200">{label}</span>
        {description && (
          <span className="mt-0.5 block text-xs leading-relaxed text-slate-400">
            {description}
          </span>
        )}
      </span>
    </label>
  )
}

/* ------------------------------------------------------------------ */

export function Pill({
  children,
  color,
  className,
}: {
  children: ReactNode
  color?: string
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1',
        'text-[0.7rem] font-semibold uppercase tracking-[0.12em]',
        className,
      )}
      style={
        color
          ? { color, borderColor: `${color}55`, background: `${color}14` }
          : { color: '#94a3b8', borderColor: '#33415566', background: '#1e293b40' }
      }
    >
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ */

export function Callout({
  kind = 'note',
  title,
  children,
}: {
  kind?: 'note' | 'source' | 'warning' | 'hypothetical'
  title?: string
  children: ReactNode
}) {
  const styles = {
    note: { border: 'border-cyan-400/25', bg: 'bg-cyan-400/[0.06]', label: 'Note', color: '#67e8f9' },
    source: {
      border: 'border-slate-400/25',
      bg: 'bg-slate-100/[0.03]',
      label: 'In the essay',
      color: '#cbd5e1',
    },
    warning: {
      border: 'border-amber-400/30',
      bg: 'bg-amber-400/[0.06]',
      label: 'Careful',
      color: '#fcd34d',
    },
    hypothetical: {
      border: 'border-fuchsia-400/30',
      bg: 'bg-fuchsia-400/[0.06]',
      label: 'Hypothetical — not in the essay',
      color: '#f0abfc',
    },
  }[kind]

  return (
    <div className={cn('rounded-xl border px-4 py-3.5', styles.border, styles.bg)}>
      <p
        className="mb-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em]"
        style={{ color: styles.color }}
      >
        {title ?? styles.label}
      </p>
      <div className="space-y-2 text-sm leading-relaxed text-slate-300">{children}</div>
    </div>
  )
}

/* ------------------------------------------------------------------ */

export function SectionHeading({
  eyebrow,
  title,
  lede,
}: {
  eyebrow?: string
  title: string
  lede?: string
}) {
  return (
    <header className="mb-8">
      {eyebrow && (
        <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-cyan-300/70">
          {eyebrow}
        </p>
      )}
      <h1 className="font-[family-name:--font-display] text-3xl leading-tight sm:text-4xl">
        {title}
      </h1>
      {lede && (
        <p className="mt-3 max-w-3xl text-[0.98rem] leading-relaxed text-slate-400">
          {lede}
        </p>
      )}
    </header>
  )
}

/* ------------------------------------------------------------------ */

export function TaskGuide({
  title = 'What to do',
  steps,
  className,
}: {
  title?: string
  steps: string[]
  className?: string
}) {
  return (
    <aside className={cn('rounded-2xl border border-cyan-400/25 bg-cyan-400/[0.05] p-5', className)}>
      <h2 className="text-sm font-semibold text-cyan-100">{title}</h2>
      <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-cyan-400/40 bg-cyan-400/10 text-xs font-semibold text-cyan-200">
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </aside>
  )
}

/* ------------------------------------------------------------------ */

export function ChoiceGroup({
  name,
  options,
  value,
  onChange,
  disabled,
  renderNote,
}: {
  name: string
  options: Array<{ id: string; label: string }>
  value?: string
  onChange: (id: string) => void
  disabled?: boolean
  renderNote?: (id: string) => ReactNode
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="sr-only">{name}</legend>
      {options.map((opt) => {
        const selected = value === opt.id
        return (
          <div key={opt.id}>
            <label
              className={cn(
                'flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left',
                'text-sm leading-relaxed transition-colors duration-200',
                disabled ? 'cursor-not-allowed opacity-75' : 'cursor-pointer',
                selected
                  ? 'border-cyan-400/50 bg-cyan-400/10 text-slate-100'
                  : 'border-slate-400/15 bg-slate-100/[0.02] text-slate-300 hover:border-slate-300/30 hover:bg-slate-100/[0.05]',
              )}
            >
              <input
                type="radio"
                name={name}
                value={opt.id}
                checked={selected}
                disabled={disabled}
                onChange={() => onChange(opt.id)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={cn(
                  'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
                  selected ? 'border-cyan-300' : 'border-slate-500',
                )}
              >
                {selected && <span className="h-2 w-2 rounded-full bg-cyan-300" />}
              </span>
              <span>{opt.label}</span>
            </label>
            {renderNote?.(opt.id)}
          </div>
        )
      })}
    </fieldset>
  )
}
