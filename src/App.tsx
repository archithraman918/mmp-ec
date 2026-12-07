import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Nav } from './components/layout/Nav'
import Introduction from './pages/Introduction'
import StoryMode from './pages/StoryMode'
import IdentityLab from './pages/IdentityLab'
import TheoryExplorer from './pages/TheoryExplorer'
import ConceptMap from './pages/ConceptMap'
import Assessment from './pages/Assessment'
import InstructorGuide from './pages/InstructorGuide'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    window.requestAnimationFrame(() => {
      const main = document.querySelector<HTMLElement>('main')
      if (main) {
        main.focus({ preventScroll: true })
      }
    })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only rounded-lg bg-cyan-400 px-4 py-2 font-medium text-slate-950 focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>

      <Nav />
      <ScrollToTop />

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Routes>
          <Route path="/" element={<Introduction />} />
          <Route path="/story" element={<StoryMode />} />
          <Route path="/story/:chapterId" element={<StoryMode />} />
          <Route path="/lab" element={<IdentityLab />} />
          <Route path="/theories" element={<TheoryExplorer />} />
          <Route path="/concepts" element={<ConceptMap />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/guide" element={<InstructorGuide />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="mt-20 border-t border-slate-400/12 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs leading-relaxed text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            An independent teaching tool for Rutgers Philosophy 329: Minds, Machines and
            Persons. Built around Daniel Dennett, “Where Am I?”, in{' '}
            <em>Brainstorms</em> (Bradford Books, 1978).
          </p>
          <p className="shrink-0">
            Runs entirely in your browser. No accounts, no tracking, no data leaves this
            device.
          </p>
        </div>
      </footer>
    </div>
  )
}
