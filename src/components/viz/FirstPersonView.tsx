import {
  ALL_CHANNELS,
  CHANNEL_DIRECTION,
  CHANNEL_LABEL,
  type Channel,
  type ProcessorId,
  type SimulationState,
  type SystemReport,
} from '../../sim/model'
import { cn } from '../../lib/cn'

export type Scene = 'lab' | 'tunnel' | 'auditorium'

const SCENE_CAPTION: Record<Scene, string> = {
  lab: 'Houston — the life-support laboratory. You are looking through the glass at Yorick.',
  tunnel: 'One mile under Tulsa, Oklahoma. The warhead is in front of you.',
  auditorium: 'The colloquium. You are at the lectern, mid-sentence.',
}

function SceneArt({ scene, animated }: { scene: Scene; animated: boolean }) {
  if (scene === 'tunnel') {
    return (
      <g>
        <rect x="0" y="0" width="800" height="450" fill="#140d0a" />
        {/* Rock walls */}
        <path d="M0 0 L190 0 L150 120 L205 250 L130 380 L170 450 L0 450 Z" fill="#241610" />
        <path d="M800 0 L620 0 L665 130 L600 260 L680 390 L630 450 L800 450 Z" fill="#241610" />
        <path d="M190 0 L620 0 L600 60 L215 60 Z" fill="#1c110c" />
        {/* Warhead device */}
        <g transform="translate(400 280)">
          <rect x="-110" y="-50" width="220" height="110" rx="14" fill="#2b1f18" stroke="#6b4a33" strokeWidth="3" />
          <rect x="-86" y="-28" width="172" height="26" rx="6" fill="#3a2a1f" />
          <text x="0" y="36" textAnchor="middle" fontSize="26" letterSpacing="0.3em" fill="#b4794a" fontWeight="700">
            STUD
          </text>
          <circle cx="0" cy="-66" r="9" fill="#f97316">
            {animated && (
              <animate attributeName="opacity" values="0.25;1;0.25" dur="1.1s" repeatCount="indefinite" />
            )}
          </circle>
        </g>
        {/* Geiger counter pinned off the dial */}
        <g transform="translate(118 380)">
          <rect x="-58" y="-40" width="116" height="80" rx="10" fill="#101c16" stroke="#2f6b4a" strokeWidth="2.5" />
          <path d="M-40 14 A 40 40 0 0 1 40 14" fill="none" stroke="#2f6b4a" strokeWidth="2" />
          <line x1="0" y1="14" x2="34" y2="-12" stroke="#fb7185" strokeWidth="3" strokeLinecap="round" />
          <text x="0" y="33" textAnchor="middle" fontSize="12" fill="#5fa882" letterSpacing="0.15em">
            OFF DIAL
          </text>
        </g>
      </g>
    )
  }

  if (scene === 'auditorium') {
    return (
      <g>
        <rect x="0" y="0" width="800" height="450" fill="#0a0f1e" />
        {/* Seating rows */}
        {[0, 1, 2, 3, 4].map((row) => (
          <g key={row} opacity={0.3 + row * 0.1}>
            {Array.from({ length: 9 }).map((_, i) => (
              <circle
                key={i}
                cx={80 + i * 80 + (row % 2) * 18}
                cy={170 + row * 52}
                r={14 + row * 1.6}
                fill="#1b2744"
              />
            ))}
            <rect x="20" y={188 + row * 52} width="760" height={18 + row * 3} rx="6" fill="#141d35" />
          </g>
        ))}
        {/* Lectern edge */}
        <path d="M250 450 L550 450 L512 392 L288 392 Z" fill="#17213c" stroke="#2c3b63" strokeWidth="2" />
        <rect x="300" y="396" width="200" height="8" rx="4" fill="#24314f" />
        <text x="400" y="80" textAnchor="middle" fontSize="19" fill="#44557d" letterSpacing="0.3em">
          PHILOSOPHY 329
        </text>
      </g>
    )
  }

  // Laboratory
  return (
    <g>
      <rect x="0" y="0" width="800" height="450" fill="#070d1c" />
      {/* Back wall panels */}
      {[60, 250, 440, 630].map((x) => (
        <rect key={x} x={x} y="40" width="130" height="90" rx="8" fill="#0d1730" stroke="#1d2a4c" strokeWidth="2" />
      ))}
      {/* Floor */}
      <path d="M0 340 L800 340 L800 450 L0 450 Z" fill="#0a1124" />
      <path d="M0 340 L800 340" stroke="#1d2a4c" strokeWidth="2" />
      {/* The vat, seen through the glass */}
      <g transform="translate(400 250)">
        <rect x="-96" y="-150" width="192" height="250" rx="18" fill="#0b2b36" stroke="#1f5d6e" strokeWidth="3" />
        <rect x="-78" y="-128" width="156" height="210" rx="12" fill="#0d3a49" fillOpacity="0.7" />
        <g transform="translate(0 -24) scale(1.35)">
          <path
            d="M0 -46 C 29 -46 52 -30 52 -6 C 52 16 34 34 10 36 L 6 46 C 4 49 -2 49 -4 46 L -8 36 C -32 33 -50 16 -50 -6 C -50 -30 -29 -46 0 -46 Z"
            fill="#22d3ee"
            fillOpacity="0.18"
            stroke="#22d3ee"
            strokeWidth="3"
          />
          <path d="M0 -44 C -4 -24 4 -6 0 34" fill="none" stroke="#22d3ee" strokeWidth="2" strokeOpacity="0.8" />
        </g>
        {animated &&
          [-50, -10, 36].map((x, i) => (
            <circle key={x} cx={x} cy={70} r={3 + i} fill="#22d3ee" fillOpacity="0.45">
              <animate attributeName="cy" values="70;-120" dur={`${4 + i}s`} repeatCount="indefinite" />
            </circle>
          ))}
      </g>
      {/* Technicians, out of focus */}
      <g fill="#16213c" opacity="0.9">
        <circle cx="110" cy="300" r="26" />
        <path d="M70 450 C70 380 150 380 150 450 Z" />
        <circle cx="700" cy="310" r="24" />
        <path d="M664 450 C664 388 736 388 736 450 Z" />
      </g>
    </g>
  )
}

export function FirstPersonView({
  scene,
  state,
  report,
  animated,
  processorId = 'yorick',
  className,
}: {
  scene: Scene
  state: SimulationState
  report: SystemReport
  animated: boolean
  processorId?: ProcessorId
  className?: string
}) {
  const processor = report.processors.find((item) => item.id === processorId)!
  const vision = processor.receiving.includes('vision')
  const hearing = processor.receiving.includes('hearing')
  const noBody = state.connectedBody === null

  return (
    <figure className={cn('m-0', className)}>
      <div className="relative overflow-hidden rounded-2xl border border-slate-400/20 bg-black">
        <svg viewBox="0 0 800 450" className="block h-auto w-full" role="img" aria-label={
          vision
            ? `First-person view. ${SCENE_CAPTION[scene]}`
            : 'First-person view. No visual signal is reaching the processor.'
        }>
          {vision ? (
            <SceneArt scene={scene} animated={animated} />
          ) : (
            <g>
              <rect x="0" y="0" width="800" height="450" fill="#05070e" />
              <text
                x="400"
                y="215"
                textAnchor="middle"
                fontSize="26"
                letterSpacing="0.3em"
                fill="#475569"
              >
                NO VISUAL SIGNAL
              </text>
              <text x="400" y="252" textAnchor="middle" fontSize="15" fill="#334155">
                {noBody
                  ? 'No body is connected to this processor.'
                  : 'The vision transceivers have failed.'}
              </text>
            </g>
          )}

          {/* Visor vignette */}
          <rect x="0" y="0" width="800" height="450" fill="url(#fpv-vignette)" pointerEvents="none" />
          <defs>
            <radialGradient id="fpv-vignette" cx="50%" cy="48%" r="72%">
              <stop offset="55%" stopColor="#000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000" stopOpacity="0.72" />
            </radialGradient>
          </defs>
        </svg>

        {/* HUD: channel status */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap gap-1.5 p-2.5 sm:p-3">
          {ALL_CHANNELS.map((c: Channel) => {
            const live =
              state.channels[c] &&
              !noBody &&
              (CHANNEL_DIRECTION[c] === 'sensory'
                ? processor.receiving.includes(c as 'vision' | 'hearing' | 'touch')
                : processor.driving.includes(c as 'speech' | 'movement'))
            return (
              <span
                key={c}
                className={cn(
                  'rounded border px-1.5 py-0.5 text-[0.56rem] font-semibold tracking-[0.12em] uppercase sm:text-[0.64rem]',
                  live
                    ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-200'
                    : 'border-rose-500/40 bg-rose-500/10 text-rose-300 line-through',
                )}
              >
                {CHANNEL_LABEL[c]}
              </span>
            )
          })}
        </div>

        {/* Audio indicator */}
        <div className="pointer-events-none absolute bottom-3 left-3 flex items-end gap-[3px]" aria-hidden>
          {[10, 18, 26, 16, 22, 12].map((h, i) => (
            <span
              key={i}
              className={cn('w-[3px] rounded-sm', hearing ? 'bg-cyan-400/80' : 'bg-slate-700')}
              style={{
                height: hearing ? h : 3,
                animation: hearing && animated ? `soft-pulse ${0.8 + i * 0.13}s ease-in-out infinite` : undefined,
              }}
            />
          ))}
          <span className="ml-2 text-[0.6rem] tracking-[0.16em] text-slate-500 uppercase">
            {hearing ? 'audio' : 'silence'}
          </span>
        </div>

        {/* Agency indicator */}
        <div className="pointer-events-none absolute bottom-3 right-3 text-right">
          <span
            className={cn(
              'rounded border px-2 py-1 text-[0.6rem] font-semibold tracking-[0.14em] uppercase',
              processor.driving.length > 0
                ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
                : 'border-amber-400/40 bg-amber-400/10 text-amber-300',
            )}
          >
            {processor.driving.length > 0 ? 'Motor control live' : 'No motor control'}
          </span>
        </div>
      </div>

      <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-500">
        Viewing as {processor.name}.{' '}
        {vision ? SCENE_CAPTION[scene] : 'No visual signal is reaching this processor.'}
      </figcaption>
    </figure>
  )
}
