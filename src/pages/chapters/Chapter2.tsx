import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BodyGlyph, BrainGlyph } from '../../components/viz/glyphs'
import { SystemDiagram } from '../../components/viz/SystemDiagram'
import { SystemReadout } from '../../components/viz/SystemReadout'
import { Button, Callout, Toggle } from '../../components/ui/primitives'
import { PredictionBlock } from '../../components/ui/PredictionBlock'
import { useMotionEnabled } from '../../state/progress'
import { useSim } from '../../sim/context'
import { ALL_CHANNELS, CHANNEL_LABEL } from '../../sim/model'
import { useChapterPreset, Prose, Stage } from './shared'

/** The operation itself: Yorick travels from Hamlet's skull to the vat. */
function ExtractionAnimation({ extracted, animated }: { extracted: boolean; animated: boolean }) {
  const transition = animated
    ? { duration: 1.5, ease: [0.65, 0, 0.35, 1] as const }
    : { duration: 0 }

  return (
    <svg
      viewBox="0 0 900 420"
      className="h-auto w-full"
      role="img"
      aria-label={
        extracted
          ? 'Yorick now floats in the Houston vat, linked to Hamlet by radio.'
          : 'Yorick is inside Hamlet’s skull, in the ordinary arrangement.'
      }
    >
      {/* Vat, appears once the operation is done */}
      <AnimatePresence>
        {extracted && (
          <motion.g
            initial={animated ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: animated ? 0.5 : 0 }}
          >
            <path
              d="M118 92 L262 92 L262 300 C262 318 240 328 190 328 C140 328 118 318 118 300 Z"
              fill="#0c2a34"
              fillOpacity="0.55"
              stroke="#4d7c93"
              strokeWidth="2.5"
            />
            <rect x="110" y="72" width="160" height="20" rx="6" fill="#131d35" stroke="#3a4b78" strokeWidth="2" />
            <path d="M126 338 L254 338 L242 362 L138 362 Z" fill="#0d1526" stroke="#27365a" strokeWidth="2" />
            <text x="190" y="392" textAnchor="middle" fontSize="19" fill="#22d3ee" fontWeight="600" letterSpacing="0.1em">
              YORICK
            </text>
            <text x="190" y="412" textAnchor="middle" fontSize="13" fill="#7d8eb0">
              Houston, Texas
            </text>
          </motion.g>
        )}
      </AnimatePresence>

      {/* Radio links */}
      <AnimatePresence>
        {extracted && (
          <motion.g
            initial={animated ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: animated ? 1.1 : 0 }}
          >
            {[-34, 0, 34].map((off, i) => (
              <path
                key={off}
                d={`M280 ${212 + off} C 420 ${182 + off * 1.6} 540 ${182 + off * 1.6} 648 ${150 + off * 0.5}`}
                fill="none"
                stroke="#22d3ee"
                strokeOpacity="0.55"
                strokeWidth="2"
                strokeDasharray="4 12"
                strokeLinecap="round"
                style={animated ? { animation: `dash-flow ${6 + i}s linear infinite` } : undefined}
              />
            ))}
            <text x="464" y="128" textAnchor="middle" fontSize="13" fill="#5b7fa6" letterSpacing="0.12em">
              PAIRED RADIO TRANSCEIVERS
            </text>
          </motion.g>
        )}
      </AnimatePresence>

      {/* The body */}
      <g transform="translate(690 230)">
        <BodyGlyph
          color="#60a5fa"
          alive
          responsive
          animated={animated}
          antennae={extracted}
          label="HAMLET"
          sublabel={extracted ? 'Empty cranium, antennae fitted' : 'Brain in place'}
        />
      </g>

      {/* Yorick, travelling */}
      <motion.g
        initial={false}
        animate={
          extracted
            ? { x: 190, y: 218, scale: 1.25 }
            : { x: 690, y: 150, scale: 0.36 }
        }
        transition={transition}
      >
        <BrainGlyph color="#22d3ee" strokeWidth={extracted ? 3 : 6} />
      </motion.g>
    </svg>
  )
}

export default function Chapter2() {
  useChapterPreset('extracted')
  const animated = useMotionEnabled()
  const { state, report, toggleChannel } = useSim()
  const [extracted, setExtracted] = useState(false)

  return (
    <div className="space-y-8">
      <Prose>
        <p>
          Dennett must recover a warhead under Tulsa. The radiation would damage his
          brain but not his body, so the scientists remove the brain before the mission.
        </p>
        <p>
          Every cut nerve is replaced by a radio link. The brain still receives the
          body’s sensory signals and still sends commands to its muscles. Only the
          distance between brain and body has changed.
        </p>
      </Prose>

      <Stage
        label="Try it"
        title="Move the brain to the vat"
        aside={
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={() => setExtracted((v) => !v)}>
              {extracted ? 'Rewind to before the operation' : 'Perform the extraction'}
            </Button>
            <span className="text-xs text-slate-500">
              {extracted
                ? 'Hamlet is in Houston with an empty skull; Yorick is in the vat a corridor away.'
                : 'The ordinary arrangement: one brain, one body, no radio involved.'}
            </span>
          </div>
        }
      >
        <ExtractionAnimation extracted={extracted} animated={animated} />
      </Stage>

      <Prose>
        <p>
          After the operation, Dennett wakes in Houston and asks, “Where am I?” His body
          is in one room. His brain is in a vat nearby.
        </p>
        <p>
          His body has two antennae in its empty skull. He walks down the hall to look
          at his own brain.
        </p>
      </Prose>

      <Stage
        label="Try it"
        title="Turn each radio link on and off"
        aside={
          <p className="text-xs leading-relaxed text-slate-500">
            Cutting a channel here is the same operation the Tulsa accident will perform
            on him involuntarily in two chapters’ time. For now you can put them back.
          </p>
        }
      >
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <SystemDiagram state={state} report={report} animated={animated} />
          </div>
          <div className="space-y-5">
            <div>
              <p className="mb-2.5 text-[0.65rem] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                Transceiver pairs
              </p>
              <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
                {ALL_CHANNELS.map((c) => (
                  <Toggle
                    key={c}
                    checked={state.channels[c]}
                    onChange={() => toggleChannel(c)}
                    label={CHANNEL_LABEL[c]}
                    accent="#22d3ee"
                  />
                ))}
              </div>
            </div>
            <SystemReadout state={state} report={report} />
          </div>
        </div>
      </Stage>

      <Callout kind="note" title="What the extraction isolates">
        <p>
          Only one thing has changed: the distance between brain and body. Dennett’s
          memories and abilities remain the same.
        </p>
      </Callout>

      <PredictionBlock
        id="ch2-location"
        kind="philosophical"
        question="Dennett is standing in the laboratory in Houston, looking through the glass at his own brain. Where is he?"
        options={[
          { id: 'vat', label: 'In the vat. That is where the thinking is physically happening.' },
          { id: 'body', label: 'Outside the vat, in his body, looking in.' },
          { id: 'both', label: 'In both places at once. He is a scattered object now.' },
          { id: 'illformed', label: 'The question has no single answer; it is several questions wearing one coat.' },
        ]}
        reveal={
          <>
            <p>
              Dennett tries to think, “Here I am in the vat.” He cannot make the thought
              feel true. His point of view still seems to be with the body looking
              through the glass.
            </p>
            <p>
              Later he considers saying that he is in both places. The essay does not
              settle on one final answer.
            </p>
          </>
        }
        significance={
          <>
            <p>
              Three questions can now come apart: Where does processing happen? Where
              is the point of view? Where is the person?
            </p>
            <p>
              Locating the brain does not automatically settle the location of the
              person.
            </p>
          </>
        }
      />
    </div>
  )
}
