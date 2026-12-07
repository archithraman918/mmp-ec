import { useId } from 'react'

/* ------------------------------------------------------------------ */
/* Brain                                                               */
/* ------------------------------------------------------------------ */

/** Stylised brain, drawn around the origin, roughly 120 x 100 units. */
export function BrainGlyph({
  color,
  opacity = 1,
  strokeWidth = 3,
}: {
  color: string
  opacity?: number
  strokeWidth?: number
}) {
  return (
    <g opacity={opacity}>
      <path
        d="M0 -46 C 29 -46 52 -30 52 -6 C 52 16 34 34 10 36 L 6 46 C 4 49 -2 49 -4 46 L -8 36 C -32 33 -50 16 -50 -6 C -50 -30 -29 -46 0 -46 Z"
        fill={color}
        fillOpacity={0.14}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {/* Longitudinal fissure */}
      <path
        d="M0 -44 C -4 -24 4 -6 0 34"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth * 0.7}
        strokeOpacity={0.85}
        strokeLinecap="round"
      />
      {/* Gyri */}
      <g
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth * 0.6}
        strokeOpacity={0.6}
        strokeLinecap="round"
      >
        <path d="M-36 -24 C -24 -18 -26 -6 -38 -2" />
        <path d="M-32 8 C -18 12 -16 24 -28 28" />
        <path d="M-16 -36 C -8 -28 -12 -18 -20 -16" />
        <path d="M36 -24 C 24 -18 26 -6 38 -2" />
        <path d="M32 8 C 18 12 16 24 28 28" />
        <path d="M16 -36 C 8 -28 12 -18 20 -16" />
      </g>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Yorick in the vat                                                   */
/* ------------------------------------------------------------------ */

export function BrainVatGlyph({
  color,
  active,
  animated,
  label,
  sublabel,
  dimmed = false,
}: {
  color: string
  active: boolean
  animated: boolean
  label: string
  sublabel?: string
  dimmed?: boolean
}) {
  const uid = useId().replace(/:/g, '')
  const glassId = `glass-${uid}`
  const fluidId = `fluid-${uid}`
  const glowId = `glow-${uid}`
  const tint = dimmed ? '#64748b' : color

  return (
    <g>
      <defs>
        <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.16" />
          <stop offset="45%" stopColor="#94a3b8" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id={fluidId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tint} stopOpacity="0.1" />
          <stop offset="100%" stopColor={tint} stopOpacity="0.26" />
        </linearGradient>
        <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Pedestal */}
      <path
        d="M-70 104 L70 104 L58 124 L-58 124 Z"
        fill="#0d1526"
        stroke="#27365a"
        strokeWidth="2"
      />
      <rect x="-30" y="110" width="60" height="4" rx="2" fill="#1b2744" />
      <circle cx="44" cy="114" r="3.5" fill={active ? tint : '#334155'}>
        {active && animated && (
          <animate
            attributeName="opacity"
            values="0.3;1;0.3"
            dur="2.4s"
            repeatCount="indefinite"
          />
        )}
      </circle>

      {/* Fluid */}
      <path
        d="M-62 -58 L62 -58 L62 82 C62 96 46 104 0 104 C-46 104 -62 96 -62 82 Z"
        fill={`url(#${fluidId})`}
      />

      {/* Bubbles */}
      {active && animated && (
        <g fill={tint} fillOpacity="0.5">
          {[
            { x: -36, r: 3.4, dur: 5.2, delay: 0 },
            { x: -12, r: 2.3, dur: 4.1, delay: 1.3 },
            { x: 20, r: 4, dur: 6.1, delay: 0.6 },
            { x: 42, r: 2.6, dur: 4.7, delay: 2.1 },
          ].map((b) => (
            <circle key={b.x} cx={b.x} cy={96} r={b.r}>
              <animate
                attributeName="cy"
                values="96;-52"
                dur={`${b.dur}s`}
                begin={`${b.delay}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0;0.6;0"
                dur={`${b.dur}s`}
                begin={`${b.delay}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>
      )}

      {/* The brain itself */}
      <g
        transform="translate(0, 14)"
        filter={active && animated ? `url(#${glowId})` : undefined}
      >
        <BrainGlyph color={tint} opacity={active ? 1 : 0.45} />
      </g>

      {/* Electrode leads from the cap down into the brain */}
      <g stroke={tint} strokeOpacity="0.55" strokeWidth="2" fill="none">
        <path d="M-26 -58 C -26 -44 -24 -36 -20 -30" />
        <path d="M0 -58 L0 -34" />
        <path d="M26 -58 C 26 -44 24 -36 20 -30" />
      </g>
      <g fill={tint} fillOpacity="0.8">
        <circle cx="-20" cy="-30" r="3" />
        <circle cx="0" cy="-34" r="3" />
        <circle cx="20" cy="-30" r="3" />
      </g>

      {/* Glass */}
      <path
        d="M-62 -58 L62 -58 L62 82 C62 96 46 104 0 104 C-46 104 -62 96 -62 82 Z"
        fill={`url(#${glassId})`}
        stroke="#5c6f9c"
        strokeOpacity="0.6"
        strokeWidth="2.5"
      />
      <path
        d="M-48 -44 L-48 70"
        stroke="#e2e8f0"
        strokeOpacity="0.18"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Cap */}
      <rect
        x="-70"
        y="-72"
        width="140"
        height="18"
        rx="6"
        fill="#131d35"
        stroke="#3a4b78"
        strokeWidth="2"
      />
      <rect x="-40" y="-82" width="18" height="12" rx="3" fill="#1c2a4a" />
      <rect x="-9" y="-86" width="18" height="16" rx="3" fill="#1c2a4a" />
      <rect x="22" y="-82" width="18" height="12" rx="3" fill="#1c2a4a" />

      <text
        x="0"
        y="152"
        textAnchor="middle"
        fontSize="22"
        fontWeight="600"
        fill={tint}
        letterSpacing="0.08em"
      >
        {label}
      </text>
      {sublabel && (
        <text x="0" y="174" textAnchor="middle" fontSize="15" fill="#8296b8">
          {sublabel}
        </text>
      )}
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Hubert, the computational duplicate                                 */
/* ------------------------------------------------------------------ */

const NET_LAYERS = [
  [-32, 0, 32],
  [-44, -15, 15, 44],
  [-32, 0, 32],
]

export function ProcessorGlyph({
  color,
  active,
  animated,
  label,
  sublabel,
  dimmed = false,
}: {
  color: string
  active: boolean
  animated: boolean
  label: string
  sublabel?: string
  dimmed?: boolean
}) {
  const uid = useId().replace(/:/g, '')
  const glowId = `pglow-${uid}`
  const faceId = `pface-${uid}`
  const tint = dimmed ? '#64748b' : color

  const columns = [-46, 0, 46]
  const nodes = NET_LAYERS.map((ys, li) => ys.map((y) => ({ x: columns[li], y })))

  return (
    <g>
      <defs>
        <linearGradient id={faceId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16203a" />
          <stop offset="100%" stopColor="#0b1222" />
        </linearGradient>
        <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Chip pins */}
      <g stroke="#3a4b78" strokeWidth="4" strokeLinecap="round">
        {[-54, -30, -6, 18, 42].map((y) => (
          <line key={`l${y}`} x1="-96" y1={y} x2="-80" y2={y} />
        ))}
        {[-54, -30, -6, 18, 42].map((y) => (
          <line key={`r${y}`} x1="80" y1={y} x2="96" y2={y} />
        ))}
      </g>

      {/* Chip body */}
      <rect
        x="-80"
        y="-76"
        width="160"
        height="150"
        rx="14"
        fill={`url(#${faceId})`}
        stroke={active ? tint : '#334155'}
        strokeWidth="2.5"
        strokeOpacity={active ? 0.85 : 0.5}
      />
      <rect
        x="-68"
        y="-64"
        width="136"
        height="126"
        rx="9"
        fill="none"
        stroke={tint}
        strokeOpacity="0.18"
        strokeWidth="1.5"
      />

      {/* Neural network */}
      <g filter={active && animated ? `url(#${glowId})` : undefined}>
        <g stroke={tint} strokeOpacity={active ? 0.4 : 0.18} strokeWidth="1.6">
          {nodes.slice(0, -1).flatMap((layer, li) =>
            layer.flatMap((a) =>
              nodes[li + 1].map((b) => (
                <line key={`${li}-${a.y}-${b.y}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
              )),
            ),
          )}
        </g>
        <g>
          {nodes.flat().map((n, i) => (
            <circle
              key={`${n.x}-${n.y}`}
              cx={n.x}
              cy={n.y}
              r="6"
              fill={tint}
              fillOpacity={active ? 0.9 : 0.35}
            >
              {active && animated && (
                <animate
                  attributeName="fill-opacity"
                  values="0.35;1;0.35"
                  dur="2.8s"
                  begin={`${(i % 5) * 0.22}s`}
                  repeatCount="indefinite"
                />
              )}
            </circle>
          ))}
        </g>
      </g>

      <text
        x="0"
        y="152"
        textAnchor="middle"
        fontSize="22"
        fontWeight="600"
        fill={tint}
        letterSpacing="0.08em"
      >
        {label}
      </text>
      {sublabel && (
        <text x="0" y="174" textAnchor="middle" fontSize="15" fill="#8296b8">
          {sublabel}
        </text>
      )}
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Bodies                                                              */
/* ------------------------------------------------------------------ */

export function BodyGlyph({
  color,
  alive,
  responsive,
  animated,
  antennae,
  brainPresent = false,
  label,
  sublabel,
}: {
  color: string
  /** Heart beating and lungs working. */
  alive: boolean
  /** Receiving motor commands from a processor. */
  responsive: boolean
  animated: boolean
  antennae: boolean
  brainPresent?: boolean
  label: string
  sublabel?: string
}) {
  const uid = useId().replace(/:/g, '')
  const gradId = `body-${uid}`
  const tint = responsive ? color : '#64748b'

  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tint} stopOpacity={responsive ? 0.42 : 0.16} />
          <stop offset="100%" stopColor={tint} stopOpacity={responsive ? 0.14 : 0.06} />
        </linearGradient>
      </defs>

      <g
        fill={`url(#${gradId})`}
        stroke={tint}
        strokeWidth="2.5"
        strokeLinejoin="round"
        opacity={alive ? 1 : 0.42}
      >
        {/* Head */}
        <circle cx="0" cy="-78" r="23" />
        {brainPresent ? (
          <path
            d="M-9 -81 C-9 -88 -3 -92 2 -89 C8 -91 12 -85 9 -78 C7 -72 -5 -72 -9 -78 Z"
            fill="#22d3ee"
            fillOpacity="0.55"
            stroke="#67e8f9"
            strokeWidth="1.2"
          />
        ) : (
          /* Empty cranium: the brain is somewhere else */
          <circle
            cx="0"
            cy="-80"
            r="11"
            fill="none"
            stroke={tint}
            strokeOpacity="0.55"
            strokeWidth="1.6"
            strokeDasharray="3 4"
          />
        )}
        {/* Torso */}
        <path d="M-26 -50 C -26 -56 -17 -60 0 -60 C 17 -60 26 -56 26 -50 L 22 12 C 22 18 13 22 0 22 C -13 22 -22 18 -22 12 Z">
          {alive && animated && (
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1 1; 1.025 1.015; 1 1"
              dur="4s"
              additive="sum"
              repeatCount="indefinite"
            />
          )}
        </path>
        {/* Arms */}
        <path d="M-26 -52 C -39 -46 -46 -22 -48 2 C -48.5 10 -40 11 -39.5 3 C -37 -17 -31 -35 -22 -42 Z" />
        <path d="M26 -52 C 39 -46 46 -22 48 2 C 48.5 10 40 11 39.5 3 C 37 -17 31 -35 22 -42 Z" />
        {/* Legs */}
        <path d="M-19 18 C -21 50 -23 74 -23 94 C -23 99 -11 99 -11 94 C -10 72 -7 46 -3 20 Z" />
        <path d="M19 18 C 21 50 23 74 23 94 C 23 99 11 99 11 94 C 10 72 7 46 3 20 Z" />
      </g>

      {/* Transceiver antennae poking through the titanium ports */}
      {antennae && (
        <g stroke={tint} strokeWidth="2.5" strokeLinecap="round" opacity={alive ? 1 : 0.4}>
          <line x1="-11" y1="-96" x2="-16" y2="-116" />
          <line x1="11" y1="-96" x2="16" y2="-116" />
          <circle cx="-16" cy="-119" r="3.5" fill={tint} stroke="none" />
          <circle cx="16" cy="-119" r="3.5" fill={tint} stroke="none">
            {responsive && animated && (
              <animate
                attributeName="opacity"
                values="0.35;1;0.35"
                dur="1.8s"
                repeatCount="indefinite"
              />
            )}
          </circle>
        </g>
      )}

      {/* Heart / vitals trace under an unresponsive body */}
      {alive && !responsive && (
        <g>
          <path
            d="M-34 62 L-18 62 L-12 50 L-4 76 L4 58 L12 62 L34 62"
            fill="none"
            stroke="#94a3b8"
            strokeOpacity="0.7"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      <text
        x="0"
        y="138"
        textAnchor="middle"
        fontSize="22"
        fontWeight="600"
        fill={tint}
        letterSpacing="0.08em"
      >
        {label}
      </text>
      {sublabel && (
        <text x="0" y="160" textAnchor="middle" fontSize="15" fill="#8296b8">
          {sublabel}
        </text>
      )}
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Dennett: deliberately unresolved                                    */
/* ------------------------------------------------------------------ */

export function DennettGlyph({ animated }: { animated: boolean }) {
  return (
    <g>
      <circle
        cx="0"
        cy="0"
        r="46"
        fill="#e2e8f0"
        fillOpacity="0.05"
        stroke="#cbd5e1"
        strokeOpacity="0.55"
        strokeWidth="2.5"
        strokeDasharray="7 9"
      >
        {animated && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 0 0"
            to="360 0 0"
            dur="38s"
            repeatCount="indefinite"
          />
        )}
      </circle>
      <text
        x="0"
        y="17"
        textAnchor="middle"
        fontSize="48"
        fontWeight="300"
        fill="#e2e8f0"
        fontFamily="Georgia, serif"
      >
        ?
      </text>
    </g>
  )
}
