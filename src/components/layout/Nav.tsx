import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { useProgress } from '../../state/progress'
import { Button } from '../ui/primitives'

export const SECTIONS = [
  { to: '/', label: 'Start here' },
  { to: '/story', label: 'Learn the story' },
  { to: '/lab', label: 'Try the lab' },
  { to: '/theories', label: 'Compare ideas' },
  { to: '/concepts', label: 'Review concepts' },
  { to: '/assessment', label: 'Check your learning' },
  { to: '/guide', label: 'Instructor guide' },
]

export function Nav() {
  const { progress, setMotion, resetAll } = useProgress()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const menuRef = useRef<HTMLDivElement>(null)
  const current = SECTIONS.find((s) =>
    s.to === '/' ? pathname === '/' : pathname.startsWith(s.to),
  ) ?? SECTIONS[0]

  useEffect(() => {
    setMenuOpen(false)
    setSettingsOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen && !settingsOpen) return
    const close = (event: KeyboardEvent | MouseEvent) => {
      if (event instanceof KeyboardEvent && event.key === 'Escape') {
        setMenuOpen(false)
        setSettingsOpen(false)
      }
      if (
        event instanceof MouseEvent &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false)
        setSettingsOpen(false)
      }
    }
    document.addEventListener('keydown', close)
    document.addEventListener('mousedown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('mousedown', close)
    }
  }, [menuOpen, settingsOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-slate-400/12 bg-[#04060e]/85 backdrop-blur-xl">
      <div ref={menuRef} className="relative mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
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
          className="hidden min-w-0 flex-1 justify-center gap-1 lg:flex"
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
                {s.label}
              </NavLink>
            )
          })}
        </nav>

        <div className="ml-auto flex min-w-0 items-center gap-2 lg:ml-0">
          <span className="truncate text-sm font-medium text-slate-300 lg:hidden">
            {current.label}
          </span>
          <button
            type="button"
            onClick={() => {
              setMenuOpen((v) => !v)
              setSettingsOpen(false)
            }}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="rounded-lg border border-slate-400/25 px-3 py-2 text-sm text-slate-200 lg:hidden"
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => {
              setSettingsOpen((v) => !v)
              setMenuOpen(false)
            }}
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

          {menuOpen && (
            <nav
              id="mobile-menu"
              aria-label="Main menu"
              className="glass absolute right-4 top-full mt-2 w-[min(22rem,calc(100vw-2rem))] rounded-2xl p-3 shadow-2xl shadow-black/60 lg:hidden"
            >
              <p className="px-3 py-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">
                Go to
              </p>
              <div className="grid gap-1">
                {SECTIONS.map((section, index) => (
                  <NavLink
                    key={section.to}
                    to={section.to}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-xl px-3 py-3 text-sm',
                        isActive
                          ? 'bg-cyan-400/12 text-cyan-100'
                          : 'text-slate-300 hover:bg-slate-100/5',
                      )
                    }
                  >
                    <span className="grid h-6 w-6 place-items-center rounded-full border border-slate-400/25 text-xs text-slate-400">
                      {index + 1}
                    </span>
                    {section.label}
                  </NavLink>
                ))}
              </div>
            </nav>
          )}

          {settingsOpen && (
            <div className="glass absolute right-4 top-full mt-2 w-72 rounded-xl p-4 shadow-2xl shadow-black/60 sm:right-6">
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
