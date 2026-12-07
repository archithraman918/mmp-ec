import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { useProgress } from '../../state/progress'
import { Button } from '../ui/primitives'

export const SECTIONS = [
  { to: '/', label: 'Introduction', short: 'Intro' },
  { to: '/story', label: 'Story Mode', short: 'Story' },
  { to: '/lab', label: 'Identity Laboratory', short: 'Lab' },
  { to: '/theories', label: 'Theory Explorer', short: 'Theories' },
  { to: '/concepts', label: 'Concept Map', short: 'Concepts' },
  { to: '/assessment', label: 'Knowledge Assessment', short: 'Assessment' },
  { to: '/guide', label: 'Instructor Guide', short: 'Guide' },
]

export function Nav() {
  const { progress, setMotion, resetAll } = useProgress()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-40 border-b border-slate-400/12 bg-[#04060e]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <NavLink
          to="/"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="Where Am I? — home"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 font-[family-name:--font-display] text-lg text-cyan-300">
            ?
          </span>
          <span className="hidden text-sm font-semibold tracking-[0.18em] text-slate-200 sm:inline">
            WHERE AM I
          </span>
        </NavLink>

        <nav
          aria-label="Main sections"
          className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SECTIONS.map((s) => {
            const active =
              s.to === '/' ? pathname === '/' : pathname.startsWith(s.to)
            return (
              <NavLink
                key={s.to}
                to={s.to}
                className={cn(
                  'shrink-0 rounded-lg px-3 py-2 text-[0.82rem] font-medium whitespace-nowrap transition-colors',
                  active
                    ? 'bg-cyan-400/12 text-cyan-200'
                    : 'text-slate-400 hover:bg-slate-100/5 hover:text-slate-200',
                )}
              >
                <span className="hidden lg:inline">{s.label}</span>
                <span className="lg:hidden">{s.short}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setSettingsOpen((v) => !v)}
            aria-expanded={settingsOpen}
            aria-label="Settings"
            className="rounded-lg border border-slate-400/20 px-2.5 py-2 text-slate-400 transition-colors hover:border-slate-300/35 hover:text-slate-200"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.8" />
              <path
                d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2L5.5 5.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {settingsOpen && (
            <div className="glass absolute right-0 top-full mt-2 w-72 rounded-xl p-4 shadow-2xl shadow-black/60">
              <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Settings
              </p>
              <label className="flex cursor-pointer items-center justify-between gap-3 py-2 text-sm text-slate-300">
                <span>
                  Animation
                  <span className="mt-0.5 block text-xs text-slate-500">
                    Turn off for reduced motion.
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={progress.settings.motion}
                  onChange={(e) => setMotion(e.target.checked)}
                  className="h-4 w-4 accent-cyan-400"
                />
              </label>
              <div className="mt-3 border-t border-slate-400/15 pt-3">
                <p className="mb-2.5 text-xs leading-relaxed text-slate-500">
                  Your answers are stored in this browser only. Nothing is uploaded.
                </p>
                <Button
                  variant="danger"
                  className="w-full"
                  onClick={() => {
                    if (
                      window.confirm(
                        'Erase all predictions, reflections and assessment answers on this device?',
                      )
                    ) {
                      resetAll()
                      setSettingsOpen(false)
                    }
                  }}
                >
                  Reset all progress
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
