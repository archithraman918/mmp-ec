import { useState, type ComponentType } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CHAPTERS, CHAPTERS_BY_ID } from '../data/chapters'
import { CONCEPTS_BY_ID } from '../data/concepts'
import { Button, Pill, TaskGuide } from '../components/ui/primitives'
import { useProgress } from '../state/progress'
import { cn } from '../lib/cn'
import Chapter1 from './chapters/Chapter1'
import Chapter2 from './chapters/Chapter2'
import Chapter3 from './chapters/Chapter3'
import Chapter4 from './chapters/Chapter4'
import Chapter5 from './chapters/Chapter5'
import Chapter6 from './chapters/Chapter6'
import Chapter7 from './chapters/Chapter7'

const BODIES: Record<string, ComponentType> = {
  characters: Chapter1,
  extraction: Chapter2,
  here: Chapter3,
  disconnection: Chapter4,
  fortinbras: Chapter5,
  hubert: Chapter6,
  divergence: Chapter7,
}

export default function StoryMode() {
  const { chapterId } = useParams()
  const navigate = useNavigate()
  const { progress, completeChapter } = useProgress()

  const id = chapterId && CHAPTERS_BY_ID[chapterId] ? chapterId : CHAPTERS[0].id
  const chapter = CHAPTERS_BY_ID[id]
  const index = CHAPTERS.findIndex((c) => c.id === id)
  const prev = index > 0 ? CHAPTERS[index - 1] : null
  const next = index < CHAPTERS.length - 1 ? CHAPTERS[index + 1] : null
  const Body = BODIES[id]
  const isDone = progress.chaptersCompleted.includes(id)
  const [skipWarning, setSkipWarning] = useState(false)
  const hasPrediction = Boolean(progress.predictions[chapter.predictionId])

  const finish = () => {
    if (!hasPrediction && !skipWarning) {
      setSkipWarning(true)
      return
    }
    completeChapter(id)
    if (next) navigate(`/story/${next.id}`)
    else navigate('/assessment')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      {/* Mobile chapter picker */}
      <div className="mb-6 sm:hidden">
        <label htmlFor="chapter-picker" className="mb-2 block text-sm font-medium text-slate-200">
          Chapter {chapter.number} of {CHAPTERS.length}
        </label>
        <select
          id="chapter-picker"
          value={id}
          onChange={(event) => navigate(`/story/${event.target.value}`)}
          className="w-full rounded-xl border border-slate-400/25 bg-[#0c1222] px-4 py-3 text-sm text-slate-100"
        >
          {CHAPTERS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.number}. {item.title}
            </option>
          ))}
        </select>
      </div>

      {/* Desktop chapter rail */}
      <nav aria-label="Chapters" className="mb-10">
        <ol className="hidden gap-1.5 overflow-x-auto pb-2 [scrollbar-width:thin] sm:flex">
          {CHAPTERS.map((c) => {
            const done = progress.chaptersCompleted.includes(c.id)
            const current = c.id === id
            return (
              <li key={c.id} className="shrink-0 lg:min-w-0 lg:flex-1">
                <Link
                  to={`/story/${c.id}`}
                  aria-current={current ? 'step' : undefined}
                  className={cn(
                    'block min-w-36 rounded-lg border px-3 py-2.5 transition-colors',
                    current
                      ? 'border-cyan-400/50 bg-cyan-400/10'
                      : 'border-slate-400/15 hover:border-slate-300/30 hover:bg-slate-100/[0.03]',
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        'grid h-5 w-5 shrink-0 place-items-center rounded text-[0.65rem] font-semibold',
                        done
                          ? 'bg-emerald-400/15 text-emerald-300'
                          : current
                            ? 'bg-cyan-400/15 text-cyan-300'
                            : 'bg-slate-700/40 text-slate-400',
                      )}
                    >
                      {done ? '✓' : c.number}
                    </span>
                    <span
                      className={cn(
                        'truncate text-xs',
                        current ? 'text-cyan-100' : 'text-slate-400',
                      )}
                    >
                      {c.title}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-10">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Pill color="#22d3ee">Chapter {chapter.number} of 7</Pill>
          <span className="text-xs text-slate-500">≈ {chapter.minutes} min</span>
          {isDone && <Pill color="#34d399">Completed</Pill>}
        </div>
        <h1 className="font-[family-name:--font-display] text-3xl leading-tight sm:text-4xl">
          {chapter.title}
        </h1>
        <p className="mt-2.5 max-w-3xl text-[1.02rem] text-slate-400">
          {chapter.subtitle}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {chapter.concepts.map((cid) => {
            const concept = CONCEPTS_BY_ID[cid]
            if (!concept) return null
            return (
              <Link key={cid} to={`/concepts?focus=${cid}`}>
                <Pill className="transition-opacity hover:opacity-75">{concept.label}</Pill>
              </Link>
            )
          })}
        </div>
      </header>

      <TaskGuide
        className="mb-8"
        title="Four steps in this chapter"
        steps={[
          'Choose an answer.',
          'Use the interactive setup.',
          'Read what happened.',
          'Decide whether your answer changed.',
        ]}
      />

      {/* Chapter body */}
      <Body />

      {/* Footer navigation */}
      <nav
        aria-label="Chapter navigation"
        className="mt-12 flex flex-col gap-4 border-t border-slate-400/12 pt-8 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          {prev ? (
            <Link
              to={`/story/${prev.id}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 px-4 py-2.5 text-sm text-slate-300 transition-colors hover:border-slate-300/40 hover:text-slate-100"
            >
              <span aria-hidden>←</span>
              <span className="truncate">{prev.title}</span>
            </Link>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-400/20 px-4 py-2.5 text-sm text-slate-300 transition-colors hover:border-slate-300/40 hover:text-slate-100"
            >
              <span aria-hidden>←</span> Introduction
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={`/lab?preset=${chapter.preset}`}
            className="text-sm text-slate-400 underline decoration-slate-600 underline-offset-4 transition-colors hover:text-slate-200"
          >
            Open this configuration in the laboratory
          </Link>
          <Button variant="primary" onClick={finish}>
            {next ? `Mark complete and continue →` : 'Finish and take the assessment →'}
          </Button>
          {skipWarning && !hasPrediction && (
            <div className="w-full rounded-xl border border-amber-400/30 bg-amber-400/[0.06] p-3 text-sm text-amber-100 sm:max-w-md">
              You have not answered this chapter’s question yet. Answer it above, or
              press the button again to skip and continue.
            </div>
          )}
        </div>
      </nav>
    </div>
  )
}
