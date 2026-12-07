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
          The Pentagon has lodged an atomic warhead a mile under Tulsa, and it is
          emitting a novel kind of radiation: catastrophic for certain brain tissues,
          harmless to everything else, and impossible to shield against. The obvious
          engineering solution, in a story written to make a philosophical point, is to
          send the body down the shaft without the brain in it.
        </p>
        <p>
          The surgeons describe the operation in a way worth taking seriously. Every
          severed nerve is reconnected by a pair of microminiaturised radio
          transceivers — one on the brain, one on the nerve stump — so that no
          information is lost and all the connectivity is preserved. Think of it, they
          tell him, as a mere stretching of the nerves. If your brain were moved an inch
          inside your skull nothing about your mind would change; they are simply making
          the nerves indefinitely elastic.
        </p>
      </Prose>

      <Stage
        label="Interactive"
        title="Perform the extraction"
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
          When he comes out of the anaesthetic he asks the traditional post-operative
          question — “Where am I?” — and the nurse tells him he is in Houston. He notes
          that this has a good chance of being true <em>one way or another</em>, which
          is the first joke in the essay that is also the thesis.
        </p>
        <p>
          A mirror shows two small antennae poking up through titanium ports cemented
          into his skull. He asks to go and see his brain.
        </p>
      </Prose>

      <Stage
        label="Interactive"
        title="Test the link"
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
          Exactly one variable has changed: the physical distance between the brain and
          the body. Nothing has been added, nothing removed, no memory altered. If your
          sense of where Dennett is has moved, the only thing that could have moved it
          is distance.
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
              Dennett tries the first answer and finds he cannot believe it. Standing on
              a folding chair in front of the glass, he attempts to think “Here I am,
              suspended in a bubbling fluid, being stared at by my own eyes” — and the
              thought will not take. He is a committed physicalist who believes his
              thoughts are tokened somewhere inside that lump of tissue, and he still
              cannot make “here” land in the tank.
            </p>
            <p>
              Later, on the helicopter to Tulsa, he settles on the third answer: he is
              in two places at once, like a man standing with one foot in Connecticut
              and the other in Rhode Island. A scattered individual. Then he notices
              something uncomfortable — the more obviously true that answer became, the
              less important the question seemed.
            </p>
          </>
        }
        significance={
          <>
            <p>
              Notice what has quietly come apart. Where the physical processing happens,
              where the point of view is centred, and where the person is have just
              become three different questions with three different answers. Before the
              operation they all picked out the same place, which is why nobody normally
              notices they are distinct.
            </p>
            <p>
              Dennett is a physicalist throughout. The problem is not that something
              non-physical has escaped the brain; it is that “where is the person?” turns
              out not to be answered by locating any particular physical object.
            </p>
          </>
        }
      />
    </div>
  )
}
