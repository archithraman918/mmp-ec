import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  CONCEPTS,
  CONCEPTS_BY_ID,
  CONCEPT_EDGES,
  GROUP_META,
  type Concept,
  type ConceptGroup,
} from '../data/concepts'
import { CHAPTERS_BY_ID } from '../data/chapters'
import { Panel, Pill, SectionHeading } from '../components/ui/primitives'
import { useMediaQuery } from '../lib/useMediaQuery'
import { useMotionEnabled, useProgress } from '../state/progress'
import { cn } from '../lib/cn'

const NODE_H = 34
const charWidth = 6.9
const CORE_CONCEPTS = new Set([
  'personal-identity',
  'numerical-vs-qualitative',
  'bodily-continuity',
  'brain-continuity',
  'psychological-continuity',
  'functionalism',
])

function nodeWidth(label: string) {
  return Math.max(96, label.length * charWidth + 26)
}

function MapView({
  selected,
  onSelect,
  viewed,
  animated,
}: {
  selected: string
  onSelect: (id: string) => void
  viewed: string[]
  animated: boolean
}) {
  const neighbours = useMemo(() => {
    const set = new Set<string>()
    for (const [a, b] of CONCEPT_EDGES) {
      if (a === selected) set.add(b)
      if (b === selected) set.add(a)
    }
    return set
  }, [selected])

  return (
    <svg
      viewBox="0 0 1020 760"
      className="h-auto w-full"
      role="img"
      aria-label="Concept map. Use the list below the map for a keyboard-accessible version."
    >
      {/* Cluster backdrops */}
      <g>
        <rect x="18" y="26" width="458" height="612" rx="26" fill="#22d3ee" fillOpacity="0.028" stroke="#22d3ee" strokeOpacity="0.14" />
        <text x="40" y="56" fontSize="13" fill="#22d3ee" fillOpacity="0.7" letterSpacing="0.18em">
          MIND AND CONSCIOUSNESS
        </text>
        <rect x="514" y="26" width="488" height="612" rx="26" fill="#a78bfa" fillOpacity="0.028" stroke="#a78bfa" strokeOpacity="0.14" />
        <text x="536" y="56" fontSize="13" fill="#a78bfa" fillOpacity="0.7" letterSpacing="0.18em">
          PERSONAL IDENTITY
        </text>
      </g>

      {/* Edges */}
      <g>
        {CONCEPT_EDGES.map(([a, b]) => {
          const ca = CONCEPTS_BY_ID[a]
          const cb = CONCEPTS_BY_ID[b]
          const hot = a === selected || b === selected
          return (
            <line
              key={`${a}|${b}`}
              x1={ca.x}
              y1={ca.y}
              x2={cb.x}
              y2={cb.y}
              stroke={hot ? '#67e8f9' : '#334866'}
              strokeOpacity={hot ? 0.8 : 0.4}
              strokeWidth={hot ? 2 : 1.2}
            />
          )
        })}
      </g>

      {/* Nodes */}
      <g>
        {CONCEPTS.map((c) => {
          const text = c.short ?? c.label
          const w = nodeWidth(text)
          const isSel = c.id === selected
          const isNear = neighbours.has(c.id)
          const colour = GROUP_META[c.group].color
          const seen = viewed.includes(c.id)
          return (
            <g
              key={c.id}
              transform={`translate(${c.x - w / 2} ${c.y - NODE_H / 2})`}
              onClick={() => onSelect(c.id)}
              className="cursor-pointer"
              opacity={isSel || isNear || selected === '' ? 1 : 0.5}
            >
              <title>{c.label}</title>
              <rect
                width={w}
                height={NODE_H}
                rx={NODE_H / 2}
                fill={isSel ? colour : '#0c1426'}
                fillOpacity={isSel ? 0.22 : 0.92}
                stroke={colour}
                strokeOpacity={isSel ? 1 : isNear ? 0.6 : 0.32}
                strokeWidth={isSel ? 2.4 : 1.4}
              />
              {seen && !isSel && (
                <circle cx={w - 11} cy={11} r="3" fill="#34d399" fillOpacity="0.8" />
              )}
              <text
                x={w / 2}
                y={NODE_H / 2 + 4.5}
                textAnchor="middle"
                fontSize="12.5"
                fill={isSel ? '#f1f5f9' : '#b6c4dc'}
                fontWeight={isSel ? 600 : 400}
              >
                {text}
              </text>
            </g>
          )
        })}
      </g>

      {/* Method node connector hint */}
      <text x="500" y="736" textAnchor="middle" fontSize="12" fill="#64748b">
        Both clusters are reached through the same method: one imagined case at a time.
      </text>

      {animated && (
        <circle r="4" fill="#67e8f9" fillOpacity="0.9">
          <animateMotion
            dur="9s"
            repeatCount="indefinite"
            path={`M${CONCEPTS_BY_ID['mind-body-problem'].x} ${CONCEPTS_BY_ID['mind-body-problem'].y} L${CONCEPTS_BY_ID['personal-identity'].x} ${CONCEPTS_BY_ID['personal-identity'].y}`}
          />
        </circle>
      )}
    </svg>
  )
}

function ConceptDetail({ c }: { c: Concept }) {
  const chapter = CHAPTERS_BY_ID[c.chapter]
  const colour = GROUP_META[c.group].color

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Pill color={colour}>{GROUP_META[c.group].label}</Pill>
      </div>
      <h3
        className="font-[family-name:--font-display] text-2xl"
        style={{ color: colour }}
      >
        {c.label}
      </h3>

      <dl className="mt-4 space-y-4 text-sm leading-relaxed">
        <div>
          <dt className="mb-1 text-[0.62rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
            Definition
          </dt>
          <dd className="text-slate-300">{c.definition}</dd>
        </div>
        <div>
          <dt className="mb-1 text-[0.62rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
            Example
          </dt>
          <dd className="text-slate-300">{c.example}</dd>
        </div>
        <div>
          <dt className="mb-1 text-[0.62rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
            In the reading
          </dt>
          <dd className="text-slate-300">{c.inTheReading}</dd>
        </div>
        <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-3.5">
          <dt className="mb-1 text-[0.62rem] font-semibold tracking-[0.16em] text-amber-300 uppercase">
            Common misconception
          </dt>
          <dd className="text-slate-300">{c.misconception}</dd>
        </div>
        <div>
          <dt className="mb-2 text-[0.62rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
            Connects to
          </dt>
          <dd className="flex flex-wrap gap-1.5">
            {c.related.map((r) => {
              const rc = CONCEPTS_BY_ID[r]
              if (!rc) return null
              return (
                <Link
                  key={r}
                  to={`/concepts?focus=${r}`}
                  className="rounded-lg border px-2.5 py-1 text-xs transition-opacity hover:opacity-75"
                  style={{
                    color: GROUP_META[rc.group].color,
                    borderColor: `${GROUP_META[rc.group].color}44`,
                    background: `${GROUP_META[rc.group].color}10`,
                  }}
                >
                  {rc.label}
                </Link>
              )
            })}
          </dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-400/12 pt-4">
        <Link
          to={`/story/${c.chapter}`}
          className="rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 py-2 text-xs text-cyan-200 transition-colors hover:bg-cyan-400/20"
        >
          Chapter {chapter.number}: {chapter.title} →
        </Link>
        {c.preset && (
          <Link
            to={`/lab?preset=${c.preset}`}
            className="rounded-lg border border-slate-400/25 px-3 py-2 text-xs text-slate-300 transition-colors hover:border-slate-300/40"
          >
            Run the experiment →
          </Link>
        )}
      </div>
    </div>
  )
}

export default function ConceptMap() {
  const [params, setParams] = useSearchParams()
  const wide = useMediaQuery('(min-width: 1024px)')
  const animated = useMotionEnabled()
  const { progress, viewConcept } = useProgress()

  const focus = params.get('focus')
  const [selected, setSelected] = useState(
    focus && CONCEPTS_BY_ID[focus] ? focus : 'personal-identity',
  )
  const [hasChosen, setHasChosen] = useState(Boolean(focus))
  const [showAll, setShowAll] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (focus && CONCEPTS_BY_ID[focus]) {
      setSelected(focus)
      setHasChosen(true)
    }
  }, [focus])

  useEffect(() => {
    if (hasChosen) viewConcept(selected)
  }, [hasChosen, selected, viewConcept])

  const select = (id: string) => {
    setSelected(id)
    setHasChosen(true)
    if (params.has('focus')) {
      params.delete('focus')
      setParams(params, { replace: true })
    }
  }

  const concept = CONCEPTS_BY_ID[selected]
  const visibleConcepts = CONCEPTS.filter((concept) => {
    const matches = concept.label.toLowerCase().includes(search.trim().toLowerCase())
    return matches && (showAll || search.trim() !== '' || CORE_CONCEPTS.has(concept.id))
  })
  const byGroup = (g: ConceptGroup) => visibleConcepts.filter((c) => c.group === g)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading
        eyebrow="Review"
        title="Key Concepts"
        lede="Start with six core ideas. Select one to read a plain definition, an example, and a common mistake."
      />

      {wide && (
        <Panel className="mb-6 p-4 sm:p-6">
          <MapView
            selected={selected}
            onSelect={select}
            viewed={progress.conceptsViewed}
            animated={animated}
          />
        </Panel>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="order-2 min-w-0 space-y-4 lg:order-1">
          {/* Always present: the keyboard-accessible list */}
          <Panel className="p-5">
            <p className="mb-4 text-[0.64rem] font-semibold tracking-[0.18em] text-slate-500 uppercase">
              {showAll || search ? 'Browse concepts' : 'Six core concepts'}
            </p>
            <label htmlFor="concept-search" className="sr-only">
              Search concepts
            </label>
            <input
              id="concept-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search concepts"
              className="mb-4 w-full rounded-xl border border-slate-400/20 bg-slate-950/40 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500"
            />
            <div className="space-y-5">
              {(['mind', 'identity', 'method'] as ConceptGroup[])
                .filter((g) => byGroup(g).length > 0)
                .map((g) => (
                <div key={g}>
                  <p
                    className="mb-1 text-xs font-semibold"
                    style={{ color: GROUP_META[g].color }}
                  >
                    {GROUP_META[g].label}
                  </p>
                  <p className="mb-2.5 text-xs text-slate-500">{GROUP_META[g].question}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {byGroup(g).map((c) => {
                      const on = c.id === selected
                      const seen = progress.conceptsViewed.includes(c.id)
                      return (
                        <button
                          key={c.id}
                          onClick={() => select(c.id)}
                          aria-pressed={on}
                          className={cn(
                            'rounded-lg border px-2.5 py-1.5 text-xs transition-colors',
                            on ? 'text-slate-50' : 'text-slate-300 hover:opacity-80',
                          )}
                          style={{
                            borderColor: `${GROUP_META[g].color}${on ? '99' : '33'}`,
                            background: `${GROUP_META[g].color}${on ? '22' : '0a'}`,
                          }}
                        >
                          {seen && (
                            <span aria-hidden className="mr-1 text-emerald-400">
                              ·
                            </span>
                          )}
                          {c.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
                ))}
            </div>
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="mt-4 rounded-lg border border-slate-400/25 px-3 py-2 text-xs text-slate-300 hover:border-slate-300/40"
            >
              {showAll ? 'Show only 6 core concepts' : 'Show all 18 concepts'}
            </button>
            <p className="mt-5 text-xs text-slate-500">
              {progress.conceptsViewed.length} of {CONCEPTS.length} opened.
            </p>
          </Panel>
        </div>

        <motion.div
          key={selected}
          initial={animated ? { opacity: 0, y: 10 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="order-1 min-w-0 lg:order-2 lg:sticky lg:top-20 lg:self-start"
        >
          <Panel className="p-5 sm:p-6">
            <ConceptDetail c={concept} />
          </Panel>
        </motion.div>
      </div>
    </div>
  )
}
