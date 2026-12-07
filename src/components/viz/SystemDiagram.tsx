import { useMemo } from 'react'
import {
  ALL_CHANNELS,
  BODY_META,
  CHANNEL_DIRECTION,
  CHANNEL_LABEL,
  MOTOR_CHANNELS,
  PROCESSOR_META,
  SENSORY_CHANNELS,
  type Channel,
  type MotorChannel,
  type ProcessorId,
  type SensoryChannel,
  type SimulationState,
  type SystemReport,
} from '../../sim/model'
import { BodyGlyph, BrainVatGlyph, ProcessorGlyph } from './glyphs'
import { useMediaQuery } from '../../lib/useMediaQuery'

interface Pt {
  x: number
  y: number
}

/** Lane offsets keep each channel on its own arc so none of them overlap. */
const LANE: Record<Channel, number> = {
  vision: 80,
  hearing: 52,
  touch: 24,
  speech: 26,
  movement: 58,
}

const SENSORY_DASH = '2 13'
const MOTOR_DASH = '15 11'

function quad(a: Pt, b: Pt, bow: number) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy) || 1
  const cx = mx + (-dy / len) * bow
  const cy = my + (dx / len) * bow
  const angle = (Math.atan2(b.y - cy, b.x - cx) * 180) / Math.PI
  return {
    d: `M${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`,
    angle,
    mid: { x: 0.25 * a.x + 0.5 * cx + 0.25 * b.x, y: 0.25 * a.y + 0.5 * cy + 0.25 * b.y },
  }
}

function ChannelLink({
  from,
  to,
  channel,
  intact,
  live,
  animated,
  color,
}: {
  from: Pt
  to: Pt
  channel: Channel
  intact: boolean
  live: boolean
  animated: boolean
  color: string
}) {
  const direction = CHANNEL_DIRECTION[channel]
  const geo = quad(from, to, LANE[channel])
  const dash = direction === 'sensory' ? SENSORY_DASH : MOTOR_DASH
  const stroke = live ? color : intact ? '#3c4a6e' : '#7f1d3a'

  return (
    <g>
      <title>
        {CHANNEL_LABEL[channel]} — {direction === 'sensory' ? 'body to processor' : 'processor to body'} —{' '}
        {intact ? (live ? 'carrying signal' : 'intact but idle') : 'severed'}
      </title>

      <path
        d={geo.d}
        fill="none"
        stroke={stroke}
        strokeOpacity={intact ? 0.45 : 0.75}
        strokeWidth={2}
        strokeDasharray={intact ? undefined : '6 10'}
      />

      {live && (
        <path
          d={geo.d}
          fill="none"
          stroke={color}
          strokeWidth={direction === 'sensory' ? 3.5 : 3}
          strokeLinecap="round"
          strokeDasharray={dash}
          style={
            animated
              ? { animation: 'dash-flow 7s linear infinite' }
              : undefined
          }
        />
      )}

      {/* Arrowhead states the direction of flow without relying on colour. */}
      <g transform={`translate(${to.x} ${to.y}) rotate(${geo.angle})`}>
        <path
          d="M0 0 L-13 -6 L-9.5 0 L-13 6 Z"
          fill={stroke}
          fillOpacity={intact ? 0.95 : 0.6}
        />
      </g>

      {/* Severed links get an unmistakable break marker. */}
      {!intact && (
        <g transform={`translate(${geo.mid.x} ${geo.mid.y})`}>
          <circle r="12" fill="#1a0a14" stroke="#be123c" strokeWidth="2" />
          <path
            d="M-5 -5 L5 5 M5 -5 L-5 5"
            stroke="#fb7185"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      )}

    </g>
  )
}

/** Channel key, rendered in HTML so it stays legible at every size. */
function Legend({ state, report }: { state: SimulationState; report: SystemReport }) {
  const rows: Array<{ channel: Channel; live: boolean }> = ALL_CHANNELS.map((c) => ({
    channel: c,
    live:
      CHANNEL_DIRECTION[c] === 'sensory'
        ? report.liveSensory.includes(c as SensoryChannel)
        : report.liveMotor.includes(c as MotorChannel),
  }))

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-400/12 pt-3">
      {rows.map(({ channel, live }) => {
        const intact = state.channels[channel]
        const sensory = CHANNEL_DIRECTION[channel] === 'sensory'
        return (
          <span
            key={channel}
            className="inline-flex items-center gap-1.5 text-[0.7rem] text-slate-400"
            title={
              sensory ? 'Afferent: body to processor' : 'Efferent: processor to body'
            }
          >
            <svg width="26" height="8" aria-hidden className="shrink-0">
              <line
                x1={sensory ? 24 : 2}
                y1="4"
                x2={sensory ? 6 : 20}
                y2="4"
                stroke={!intact ? '#be123c' : live ? '#67e8f9' : '#475569'}
                strokeWidth="2"
                strokeDasharray={sensory ? '1.5 3' : '5 3'}
                strokeLinecap="round"
              />
              <path
                d={sensory ? 'M2 4 L8 1 L8 7 Z' : 'M24 4 L18 1 L18 7 Z'}
                fill={!intact ? '#be123c' : live ? '#67e8f9' : '#475569'}
              />
            </svg>
            <span className={!intact ? 'text-rose-300 line-through' : live ? 'text-slate-200' : ''}>
              {CHANNEL_LABEL[channel]}
            </span>
            <span className="text-slate-600">{sensory ? 'in' : 'out'}</span>
          </span>
        )
      })}
    </div>
  )
}

function MasterSwitchGlyph({
  at,
  active,
  labelled,
  engaged,
}: {
  at: Pt
  active: ProcessorId
  labelled: boolean
  engaged: boolean
}) {
  const color = labelled ? PROCESSOR_META[active].color : '#cbd5e1'
  const top = active === 'yorick'
  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <title>
        Master switch — {labelled ? `set to ${PROCESSOR_META[active].name}` : 'position concealed'}
      </title>
      <rect
        x="-30"
        y="-40"
        width="60"
        height="80"
        rx="12"
        fill="#0c1426"
        stroke={engaged ? color : '#334155'}
        strokeWidth="2.5"
        strokeOpacity={0.8}
      />
      <rect
        x="-17"
        y="-27"
        width="34"
        height="54"
        rx="8"
        fill="#060b16"
        stroke="#243253"
        strokeWidth="1.5"
      />
      <circle
        cx="0"
        cy={top ? -14 : 14}
        r="10"
        fill={color}
        fillOpacity={engaged ? 0.95 : 0.4}
      />
      <text
        x="0"
        y={top ? 24 : -16}
        textAnchor="middle"
        fontSize="13"
        fill="#64748b"
        fontWeight="600"
      >
        {labelled ? (top ? 'H' : 'B') : '·'}
      </text>
      <text
        x="0"
        y={top ? -9 : 19}
        textAnchor="middle"
        fontSize="13"
        fill="#05070e"
        fontWeight="700"
      >
        {labelled ? (top ? 'B' : 'H') : '?'}
      </text>
      <text x="0" y="60" textAnchor="middle" fontSize="12" fill="#7d8eb0" letterSpacing="0.1em">
        MASTER
      </text>
    </g>
  )
}

export interface SystemDiagramProps {
  state: SimulationState
  report: SystemReport
  animated: boolean
  /** Show the channel key beneath the diagram. */
  showChannelLabels?: boolean
  className?: string
}

export function SystemDiagram({
  state,
  report,
  animated,
  showChannelLabels = true,
  className,
}: SystemDiagramProps) {
  const wide = useMediaQuery('(min-width: 880px)')
  const showHubert = state.hubertRevealed
  const remoteBrain = state.yorickLocation === 'vat'

  const layout = useMemo(() => {
    if (wide) {
      return {
        viewBox: '0 0 1060 660',
        yorick: { x: 180, y: showHubert ? 180 : 300 },
        hubert: { x: 180, y: 470 },
        body: { x: 860, y: state.secondBodyConnected ? 210 : 290 },
        second: { x: 860, y: 520 },
      }
    }
    return {
      viewBox: '0 0 520 1120',
      yorick: { x: showHubert ? 140 : 260, y: 190 },
      hubert: { x: 380, y: 190 },
      body: { x: 260, y: 640 },
      second: { x: 260, y: 950 },
    }
  }, [wide, showHubert, state.secondBodyConnected])

  const bodyId = state.connectedBody
  const bodyPt = layout.body
  const pointFor = (id: ProcessorId) => (id === 'yorick' ? layout.yorick : layout.hubert)

  const yorickReport = report.processors.find((p) => p.id === 'yorick')!
  const hubertReport = report.processors.find((p) => p.id === 'hubert')!

  const routed: Record<ProcessorId, boolean> = {
    yorick: state.sensoryToYorick,
    hubert: state.sensoryToHubert && state.hubertRunning,
  }

  const motorMid = quad(pointFor(state.activeProcessor), bodyPt, 42).mid

  return (
    <div className={className}>
      <svg
        viewBox={layout.viewBox}
        className="h-auto w-full"
        role="img"
        aria-label={`System diagram. ${report.headline}. ${report.detail} ${report.bodyAction}`}
      >
        {/* Links are drawn beneath the entities. */}
        {bodyId && remoteBrain && (
          <g>
            {(['yorick', 'hubert'] as ProcessorId[]).map((pid) => {
              if (pid === 'hubert' && !showHubert) return null
              const pt = pointFor(pid)
              const color = PROCESSOR_META[pid].color
              return (
                <g key={pid}>
                  {/* Afferent: body to processor */}
                  {(['vision', 'hearing', 'touch'] as Channel[]).map((ch) => (
                    <ChannelLink
                      key={`${pid}-${ch}`}
                      from={bodyPt}
                      to={pt}
                      channel={ch}
                      intact={state.channels[ch]}
                      live={state.channels[ch] && routed[pid]}
                      animated={animated}
                      color={color}
                    />
                  ))}
                  {/* Efferent: only the selected processor reaches the muscles */}
                  {(['speech', 'movement'] as Channel[]).map((ch) => (
                    <ChannelLink
                      key={`${pid}-${ch}`}
                      from={pt}
                      to={bodyPt}
                      channel={ch}
                      intact={state.channels[ch]}
                      live={
                        state.channels[ch] &&
                        state.motorEnabled &&
                        state.activeProcessor === pid &&
                        (pid === 'yorick' || state.hubertRunning)
                      }
                      animated={animated}
                      color={color}
                    />
                  ))}
                </g>
              )
            })}
          </g>
        )}

        {/* Hypothetical second body */}
        {state.secondBodyConnected && state.secondBodyProcessor && (
          <g>
            {SENSORY_CHANNELS.map((channel) => (
              <ChannelLink
                key={`second-${channel}`}
                from={layout.second}
                to={pointFor(state.secondBodyProcessor!)}
                channel={channel}
                intact={state.channels[channel]}
                live={state.channels[channel]}
                animated={animated}
                color={PROCESSOR_META[state.secondBodyProcessor!].color}
              />
            ))}
            {MOTOR_CHANNELS.map((channel) => (
              <ChannelLink
                key={`second-${channel}`}
                from={pointFor(state.secondBodyProcessor!)}
                to={layout.second}
                channel={channel}
                intact={state.channels[channel]}
                live={state.motorEnabled && state.channels[channel]}
                animated={animated}
                color={PROCESSOR_META[state.secondBodyProcessor!].color}
              />
            ))}
          </g>
        )}

        {/* Master switch sits on the efferent bundle */}
        {bodyId && showHubert && remoteBrain && (
          <MasterSwitchGlyph
            at={motorMid}
            active={state.activeProcessor}
            labelled={state.switchLabelled}
            engaged={report.liveMotor.length > 0}
          />
        )}

        {/* Entities */}
        {remoteBrain && (
          <g transform={`translate(${layout.yorick.x} ${layout.yorick.y})`}>
            <BrainVatGlyph
              color={PROCESSOR_META.yorick.color}
              active
              animated={animated}
              label="YORICK"
              sublabel={yorickReport.agency}
            />
          </g>
        )}

        {showHubert && (
          <g transform={`translate(${layout.hubert.x} ${layout.hubert.y})`}>
            <ProcessorGlyph
              color={PROCESSOR_META.hubert.color}
              active={state.hubertRunning}
              animated={animated}
              label="HUBERT"
              sublabel={hubertReport.agency}
              dimmed={!state.hubertRunning}
            />
          </g>
        )}

        {bodyId ? (
          <g transform={`translate(${bodyPt.x} ${bodyPt.y})`}>
            <BodyGlyph
              color={BODY_META[bodyId].color}
              alive
              responsive={report.liveMotor.length > 0}
              animated={animated}
              antennae={remoteBrain}
              brainPresent={!remoteBrain && bodyId === 'hamlet'}
              label={BODY_META[bodyId].name.toUpperCase()}
              sublabel={
                !remoteBrain && bodyId === 'hamlet'
                  ? 'Yorick inside; ordinary arrangement'
                  : report.liveMotor.length > 0
                    ? 'Under control'
                    : 'Alive, unresponsive'
              }
            />
          </g>
        ) : (
          <g transform={`translate(${bodyPt.x} ${bodyPt.y})`}>
            <circle
              r="86"
              fill="none"
              stroke="#334155"
              strokeWidth="2"
              strokeDasharray="8 12"
            />
            <text
              y="6"
              textAnchor="middle"
              fontSize="18"
              fill="#64748b"
              letterSpacing="0.1em"
            >
              NO BODY
            </text>
            <text y="138" textAnchor="middle" fontSize="15" fill="#64748b">
              {state.hamletDestroyed ? 'Hamlet lost under Tulsa' : 'disconnected'}
            </text>
          </g>
        )}

        {state.secondBodyConnected && (
          <g transform={`translate(${layout.second.x} ${layout.second.y})`}>
            <BodyGlyph
              color={BODY_META.rosencrantz.color}
              alive
              responsive
              animated={animated}
              antennae
              label="ROSENCRANTZ"
              sublabel="Hypothetical second body"
            />
          </g>
        )}
      </svg>

      {showChannelLabels && <Legend state={state} report={report} />}
    </div>
  )
}
