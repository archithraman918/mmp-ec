import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useMotionEnabled, useProgress } from '../../state/progress'
import { Button, Callout, ChoiceGroup, Pill } from './primitives'

export interface PredictionOption {
  id: string
  label: string
}

export interface PredictionBlockProps {
  id: string
  /** `factual` questions have a defensible right answer about the text.
   *  `philosophical` questions do not, and are never marked wrong. */
  kind: 'factual' | 'philosophical'
  question: string
  options: PredictionOption[]
  correctId?: string
  /** Shown after the student commits to a prediction. */
  reveal: ReactNode
  /** Why it matters. Shown alongside the reveal. */
  significance: ReactNode
  /** Per-option feedback for factual questions. */
  feedback?: Record<string, string>
  /** Prompt used for the revisit step. */
  revisitPrompt?: string
}

export function PredictionBlock({
  id,
  kind,
  question,
  options,
  correctId,
  reveal,
  significance,
  feedback,
  revisitPrompt = 'Having seen that, would you answer differently?',
}: PredictionBlockProps) {
  const { progress, record } = useProgress()
  const animated = useMotionEnabled()

  const prediction = progress.predictions[id]
  const revision = progress.revisions[id]

  const [draft, setDraft] = useState<string | undefined>(prediction)
  const [revisiting, setRevisiting] = useState(Boolean(revision))

  const committed = Boolean(prediction)
  const transition = animated ? { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } : { duration: 0 }

  return (
    <section
      className="glass rounded-2xl p-5 sm:p-6"
      aria-labelledby={`${id}-heading`}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full border border-cyan-400/40 bg-cyan-400/10 text-xs font-semibold text-cyan-200">
          1
        </span>
        <Pill color={kind === 'factual' ? '#38bdf8' : '#c4b5fd'}>
          {kind === 'factual' ? 'Choose an answer' : 'Choose your view'}
        </Pill>
        {kind === 'philosophical' && (
          <span className="text-xs text-slate-500">No answer here is marked wrong.</span>
        )}
      </div>

      <h3 id={`${id}-heading`} className="mb-4 text-lg leading-snug font-medium">
        {question}
      </h3>

      <ChoiceGroup
        name={question}
        options={options}
        value={committed ? prediction : draft}
        onChange={(v) => {
          if (committed) return
          setDraft(v)
        }}
        disabled={committed}
      />

      {!committed && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            disabled={!draft}
            onClick={() => draft && record('predictions', id, draft)}
          >
            Save my answer
          </Button>
          <span className="text-xs text-slate-500">
            Pick the answer that seems best to you now.
          </span>
        </div>
      )}

      <AnimatePresence initial={false}>
        {committed && (
          <motion.div
            initial={animated ? { opacity: 0, height: 0 } : false}
            animate={{ opacity: 1, height: 'auto' }}
            transition={transition}
            className="overflow-hidden"
          >
            <div className="mt-5 space-y-4 border-t border-slate-400/15 pt-5">
              {kind === 'factual' && correctId && (
                <Callout
                  kind={prediction === correctId ? 'note' : 'warning'}
                  title={prediction === correctId ? 'Correct' : 'Not quite'}
                >
                  <p>{feedback?.[prediction] ?? ''}</p>
                  {prediction !== correctId && feedback?.[correctId] && (
                    <p className="text-slate-400">{feedback[correctId]}</p>
                  )}
                </Callout>
              )}

              <div>
                <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-cyan-300/70">
                  2 · What happened
                </p>
                <div className="space-y-2 text-sm leading-relaxed text-slate-300">
                  {reveal}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-violet-300/70">
                  3 · Why it matters
                </p>
                <div className="space-y-2 text-sm leading-relaxed text-slate-300">
                  {significance}
                </div>
              </div>

              <div className="rounded-xl border border-slate-400/15 bg-slate-100/[0.02] p-4">
                <p className="mb-1 text-[0.68rem] font-semibold tracking-[0.16em] text-violet-300/80 uppercase">
                  4 · Think again
                </p>
                <p className="mb-3 text-sm text-slate-300">{revisitPrompt}</p>
                {revisiting || revision ? (
                  <>
                    <ChoiceGroup
                      name={`${question} (revisited)`}
                      options={options}
                      value={revision}
                      onChange={(v) => record('revisions', id, v)}
                    />
                    {revision && (
                      <p className="mt-3 text-xs text-slate-400">
                        {revision === prediction
                          ? 'You kept your answer.'
                          : 'You changed your answer after seeing the result.'}
                      </p>
                    )}
                  </>
                ) : (
                  <Button onClick={() => setRevisiting(true)}>Answer again</Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ------------------------------------------------------------------ */

export function ReflectionBox({
  id,
  prompt,
  placeholder,
}: {
  id: string
  prompt: string
  placeholder?: string
}) {
  const { progress, record } = useProgress()
  const value = progress.reflections[id] ?? ''

  return (
    <div className="glass rounded-2xl p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Pill color="#c4b5fd">Reflection</Pill>
        <span className="text-xs text-slate-500">Ungraded. Saved on this device only.</span>
      </div>
      <label htmlFor={`reflect-${id}`} className="mb-3 block text-sm leading-relaxed text-slate-300">
        {prompt}
      </label>
      <textarea
        id={`reflect-${id}`}
        value={value}
        rows={4}
        placeholder={placeholder ?? 'Write a few sentences…'}
        onChange={(e) => record('reflections', id, e.target.value)}
        className="w-full resize-y rounded-xl border border-slate-400/20 bg-slate-950/50 px-3.5 py-3 text-sm leading-relaxed text-slate-200 placeholder:text-slate-600 focus:border-cyan-400/50 focus:outline-none"
      />
    </div>
  )
}
