import { useMemo, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  CATEGORY_META,
  POST_TEST,
  PRE_TEST,
  QUIZ,
  REFLECTIONS,
  type PairedQuestion,
  type QuizQuestion,
} from '../data/assessment'
import { CONCEPTS_BY_ID } from '../data/concepts'
import { CHAPTERS_BY_ID } from '../data/chapters'
import { Button, Callout, Panel, Pill, SectionHeading } from '../components/ui/primitives'
import { ReflectionBox } from '../components/ui/PredictionBlock'
import { useMotionEnabled, useProgress, type RecordBucket } from '../state/progress'
import { cn } from '../lib/cn'

type Stage = 'pre' | 'quiz' | 'reflect' | 'post' | 'summary'

const STAGES: Array<{ id: Stage; label: string; hint: string }> = [
  { id: 'pre', label: 'Pre-test', hint: '6 questions, no feedback' },
  { id: 'quiz', label: 'Main assessment', hint: '15 questions with explanations' },
  { id: 'reflect', label: 'Reflections', hint: '3 ungraded prompts' },
  { id: 'post', label: 'Post-test', hint: '6 matched questions' },
  { id: 'summary', label: 'Your summary', hint: 'What to review' },
]

function score(questions: QuizQuestion[], answers: Record<string, string>) {
  const answered = questions.filter((q) => answers[q.id])
  const correct = answered.filter((q) => answers[q.id] === q.correctId)
  return { answered: answered.length, correct: correct.length, total: questions.length }
}

/* ------------------------------------------------------------------ */

function QuestionCard({
  q,
  bucket,
  showFeedback,
  locked,
  index,
}: {
  q: QuizQuestion
  bucket: RecordBucket
  showFeedback: boolean
  locked: boolean
  index: number
}) {
  const { progress, record } = useProgress()
  const animated = useMotionEnabled()
  const answer = progress[bucket][q.id]
  const cat = CATEGORY_META[q.category]

  return (
    <Panel className="p-5 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500">
          {String(index + 1).padStart(2, '0')}
        </span>
        <Pill color={cat.color}>{cat.label}</Pill>
      </div>
      <h3 className="mb-4 text-[1.02rem] leading-snug font-medium text-slate-100">
        {q.prompt}
      </h3>

      <fieldset className="space-y-2">
        <legend className="sr-only">{q.prompt}</legend>
        {q.options.map((o) => {
          const chosen = answer === o.id
          const reveal = showFeedback && locked
          const isRight = o.id === q.correctId
          return (
            <div key={o.id}>
              <label
                className={cn(
                  'flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-relaxed transition-colors',
                  locked ? 'cursor-default' : 'cursor-pointer',
                  !reveal &&
                    (chosen
                      ? 'border-cyan-400/50 bg-cyan-400/10 text-slate-100'
                      : 'border-slate-400/15 bg-slate-100/[0.02] text-slate-300 enabled:hover:border-slate-300/30 enabled:hover:bg-slate-100/[0.05]'),
                  reveal && isRight && 'border-emerald-400/50 bg-emerald-400/10 text-slate-100',
                  reveal && chosen && !isRight && 'border-rose-400/50 bg-rose-500/10 text-slate-100',
                  reveal && !chosen && !isRight && 'border-slate-400/12 text-slate-500',
                )}
              >
                <input
                  type="radio"
                  name={q.id}
                  value={o.id}
                  checked={chosen}
                  disabled={locked}
                  onChange={() => record(bucket, q.id, o.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={cn(
                    'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[0.6rem]',
                    reveal && isRight && 'border-emerald-300 text-emerald-300',
                    reveal && chosen && !isRight && 'border-rose-300 text-rose-300',
                    !reveal && (chosen ? 'border-cyan-300' : 'border-slate-500'),
                  )}
                >
                  {reveal && isRight ? '✓' : reveal && chosen ? '✕' : chosen ? '●' : ''}
                </span>
                <span>{o.label}</span>
              </label>
              {reveal && (
                <motion.p
                  initial={animated ? { opacity: 0 } : false}
                  animate={{ opacity: 1 }}
                  className="mt-1.5 ml-4 border-l-2 border-slate-400/20 pl-3.5 text-xs leading-relaxed text-slate-400"
                >
                  {q.explanations[o.id]}
                </motion.p>
              )}
            </div>
          )
        })}
      </fieldset>

      {Boolean(answer) && locked && !showFeedback && (
        <p className="mt-3 text-xs text-slate-500">
          Answer recorded. Feedback is withheld so this stays a clean baseline.
        </p>
      )}
      {showFeedback && locked && (
        <div className="mt-4 border-t border-slate-400/12 pt-3">
          <Link
            to={`/concepts?focus=${q.concept}`}
            className="text-xs text-cyan-300/90 underline decoration-cyan-500/40 underline-offset-4 hover:text-cyan-200"
          >
            Review: {CONCEPTS_BY_ID[q.concept]?.label ?? q.concept} →
          </Link>
        </div>
      )}
    </Panel>
  )
}

/* ------------------------------------------------------------------ */

function Summary() {
  const { progress } = useProgress()
  const quizScore = score(QUIZ, progress.quiz)
  const preScore = score(PRE_TEST, progress.pre)
  const postScore = score(POST_TEST, progress.post)

  const { mastered, review } = useMemo(() => {
    const byConcept = new Map<string, { right: number; total: number }>()
    for (const q of QUIZ) {
      const a = progress.quiz[q.id]
      if (!a) continue
      const entry = byConcept.get(q.concept) ?? { right: 0, total: 0 }
      entry.total += 1
      if (a === q.correctId) entry.right += 1
      byConcept.set(q.concept, entry)
    }
    const mastered: string[] = []
    const review: string[] = []
    for (const [cid, v] of byConcept) {
      if (v.right === v.total) mastered.push(cid)
      else review.push(cid)
    }
    return { mastered, review }
  }, [progress.quiz])

  const delta =
    preScore.answered === PRE_TEST.length && postScore.answered === POST_TEST.length
      ? postScore.correct - preScore.correct
      : null

  const pairRows = PRE_TEST.map((pre) => {
    const post = POST_TEST.find((p) => p.pair === pre.pair)!
    const preA = progress.pre[pre.id]
    const postA = progress.post[post.id]
    return {
      pair: pre.pair,
      concept: CONCEPTS_BY_ID[pre.concept]?.label ?? pre.concept,
      pre: preA ? preA === pre.correctId : null,
      post: postA ? postA === post.correctId : null,
    }
  })

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Pre-test', s: preScore, color: '#64748b' },
          { label: 'Main assessment', s: quizScore, color: '#22d3ee' },
          { label: 'Post-test', s: postScore, color: '#a78bfa' },
        ].map((b) => (
          <Panel key={b.label} className="p-5">
            <p className="text-[0.64rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
              {b.label}
            </p>
            <p className="mt-2 font-[family-name:--font-display] text-3xl" style={{ color: b.color }}>
              {b.s.correct}
              <span className="text-lg text-slate-600">/{b.s.total}</span>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {b.s.answered} of {b.s.total} answered
            </p>
          </Panel>
        ))}
      </div>

      {delta !== null && (
        <Callout kind={delta > 0 ? 'note' : 'source'} title="Pre to post">
          <p>
            {delta > 0
              ? `You answered ${delta} more matched ${delta === 1 ? 'question' : 'questions'} correctly after working through the material.`
              : delta === 0
                ? 'Your matched score was the same before and after. Check the table below to see whether you got the same ones right, or traded one for another.'
              : `Your matched score went down by ${Math.abs(delta)}. Compare the rows below to see which ideas changed.`}
          </p>
        </Callout>
      )}

      {pairRows.some((r) => r.pre !== null || r.post !== null) && (
        <Panel className="overflow-hidden">
          <div className="border-b border-slate-400/12 px-5 py-3.5">
            <h3 className="text-sm font-medium text-slate-200">Matched pairs</h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Each row is the same idea tested before and after.
            </p>
          </div>
          <table className="w-full text-left text-xs">
            <thead className="text-slate-500">
              <tr>
                <th scope="col" className="px-5 py-2.5 font-medium">Concept</th>
                <th scope="col" className="px-3 py-2.5 font-medium">Before</th>
                <th scope="col" className="px-3 py-2.5 font-medium">After</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-400/10">
              {pairRows.map((r) => (
                <tr key={r.pair}>
                  <th scope="row" className="px-5 py-2.5 font-normal text-slate-300">
                    {r.concept}
                  </th>
                  {[r.pre, r.post].map((v, i) => (
                    <td key={i} className="px-3 py-2.5">
                      <span
                        className={cn(
                          'text-sm',
                          v === null && 'text-slate-600',
                          v === true && 'text-emerald-400',
                          v === false && 'text-rose-400',
                        )}
                      >
                        {v === null ? '—' : v ? '✓' : '✕'}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel className="p-5">
          <p className="mb-3 text-[0.64rem] font-semibold tracking-[0.16em] text-emerald-300/80 uppercase">
            Answered correctly in this assessment
          </p>
          {mastered.length ? (
            <div className="flex flex-wrap gap-1.5">
              {mastered.map((c) => (
                <Link key={c} to={`/concepts?focus=${c}`}>
                  <Pill color="#34d399">{CONCEPTS_BY_ID[c]?.label ?? c}</Pill>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              Answer the main assessment and this fills in.
            </p>
          )}
        </Panel>

        <Panel className="p-5">
          <p className="mb-3 text-[0.64rem] font-semibold tracking-[0.16em] text-amber-300/80 uppercase">
            Worth another look
          </p>
          {review.length ? (
            <ul className="space-y-2">
              {review.map((c) => {
                const concept = CONCEPTS_BY_ID[c]
                const chapter = concept ? CHAPTERS_BY_ID[concept.chapter] : null
                return (
                  <li key={c} className="flex flex-wrap items-center gap-2 text-sm">
                    <Link to={`/concepts?focus=${c}`}>
                      <Pill color="#fbbf24">{concept?.label ?? c}</Pill>
                    </Link>
                    {chapter && (
                      <Link
                        to={`/story/${chapter.id}`}
                        className="text-xs text-slate-400 underline decoration-slate-600 underline-offset-4 hover:text-slate-200"
                      >
                        Chapter {chapter.number}
                      </Link>
                    )}
                    {concept?.preset && (
                      <Link
                        to={`/lab?preset=${concept.preset}`}
                        className="text-xs text-slate-400 underline decoration-slate-600 underline-offset-4 hover:text-slate-200"
                      >
                        Run it
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="text-sm text-slate-500">
              Nothing is listed yet. Finish the main assessment to see what needs review.
            </p>
          )}
        </Panel>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */

export default function Assessment() {
  const [params, setParams] = useSearchParams()
  const requestedStage = params.get('stage')
  const initialStage = STAGES.some((item) => item.id === requestedStage)
    ? (requestedStage as Stage)
    : 'pre'
  const [stage, setStage] = useState<Stage>(initialStage)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [checked, setChecked] = useState<Set<string>>(() => new Set())
  const { progress } = useProgress()

  const goStage = (next: Stage) => {
    setStage(next)
    setQuestionIndex(0)
    setParams(next === 'pre' ? {} : { stage: next }, { replace: true })
  }

  const questionFlow = (
    questions: PairedQuestion[] | QuizQuestion[],
    bucket: RecordBucket,
    feedback: boolean,
    finalAction: ReactNode,
  ) => {
    const index = Math.min(questionIndex, questions.length - 1)
    const q = questions[index]
    const answer = progress[bucket][q.id]
    const isChecked = checked.has(q.id)
    const canMove = feedback ? isChecked : Boolean(answer)
    return (
      <div className="space-y-5">
        <div>
          <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
            <span>Question {index + 1} of {questions.length}</span>
            <span>{Math.round(((index + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-cyan-400 transition-[width]"
              style={{ width: `${((index + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <QuestionCard
          q={q}
          bucket={bucket}
          showFeedback={feedback}
          locked={isChecked}
          index={index}
        />

        <Panel className="flex flex-wrap items-center justify-between gap-3 p-4">
          <Button
            variant="ghost"
            disabled={index === 0}
            onClick={() => setQuestionIndex((value) => Math.max(0, value - 1))}
          >
            ← Previous
          </Button>

          {!isChecked && feedback ? (
            <Button
              variant="primary"
              disabled={!answer}
              onClick={() => setChecked((items) => new Set(items).add(q.id))}
            >
              Check my answer
            </Button>
          ) : index < questions.length - 1 ? (
            <Button
              variant="primary"
              disabled={!canMove}
              onClick={() => {
                if (!feedback) setChecked((items) => new Set(items).add(q.id))
                setQuestionIndex(index + 1)
              }}
            >
              Save and continue →
            </Button>
          ) : canMove ? (
            finalAction
          ) : (
            <Button variant="primary" disabled>
              Choose an answer first
            </Button>
          )}
        </Panel>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading
        eyebrow="Check yourself"
        title="Knowledge Assessment"
        lede="Answer one question at a time. Your answers stay on this device and are never submitted."
      />

      <nav aria-label="Assessment stages" className="mb-8 flex gap-1.5 overflow-x-auto pb-2">
        {STAGES.map((s) => (
          <button
            key={s.id}
            onClick={() => goStage(s.id)}
            aria-current={stage === s.id ? 'page' : undefined}
            className={cn(
              'min-w-max rounded-lg border px-3.5 py-2.5 text-left transition-colors',
              stage === s.id
                ? 'border-cyan-400/50 bg-cyan-400/10'
                : 'border-slate-400/15 hover:border-slate-300/30 hover:bg-slate-100/[0.03]',
            )}
          >
            <span
              className={cn(
                'block text-xs font-medium',
                stage === s.id ? 'text-cyan-100' : 'text-slate-300',
              )}
            >
              {s.label}
            </span>
            <span className="block text-[0.66rem] text-slate-500">{s.hint}</span>
          </button>
        ))}
      </nav>

      {stage === 'pre' && (
        <div className="space-y-5">
          <Callout kind="source" title="Why there is no feedback here">
            <p>
              Answer these six questions before the story. You will not see feedback
              yet. This is not graded.
            </p>
          </Callout>
          {questionFlow(
            PRE_TEST,
            'pre',
            false,
            <Link to="/story">
              <Button variant="primary">Start the story →</Button>
            </Link>,
          )}
        </div>
      )}

      {stage === 'quiz' && (
        <div className="space-y-5">
          <Callout kind="note" title="How to read the feedback">
            <p>
              Choose an answer, then select “Check my answer.” You can change your
              choice until you check it.
            </p>
          </Callout>
          {questionFlow(
            QUIZ,
            'quiz',
            true,
            <Button variant="primary" onClick={() => goStage('reflect')}>
              Continue to reflections →
            </Button>,
          )}
        </div>
      )}

      {stage === 'reflect' && (
        <div className="space-y-4">
          <Callout kind="source" title="Not graded, and not collected">
            <p>
              These are for working out what you actually think. They are saved in this
              browser and nowhere else. An instructor using this in class might ask you
              to read one aloud; nothing here is submitted anywhere.
            </p>
          </Callout>
          {REFLECTIONS.map((r) => (
            <ReflectionBox key={r.id} id={r.id} prompt={r.prompt} />
          ))}
          <Panel className="p-5 text-center">
            <Button variant="primary" onClick={() => goStage('post')}>
              Take the post-test →
            </Button>
          </Panel>
        </div>
      )}

      {stage === 'post' && (
        <div className="space-y-5">
          <Callout kind="source" title="Matched to the pre-test">
            <p>
              Each of these six tests the same idea as one of the pre-test questions,
              using a different case. Explanations appear as you answer.
            </p>
          </Callout>
          {questionFlow(
            POST_TEST,
            'post',
            true,
            <Button variant="primary" onClick={() => goStage('summary')}>
              See your summary →
            </Button>,
          )}
        </div>
      )}

      {stage === 'summary' && <Summary />}
    </div>
  )
}
