import { AXES } from '../lib/power.js'
import { AXIS_COLOR } from '../lib/colors.js'
import { fmt1, fmt2 } from '../lib/format.js'
import TierBadge from './TierBadge.jsx'

const SIZE = 240
const CX = SIZE / 2
const CY = SIZE / 2 + 4
const R = 84
const ANGLES = [-90, 30, 150] // holy top, other lower-right, occult lower-left
const LEVELS = [0.25, 0.5, 0.75, 1]

function pt(angleDeg, frac) {
  const a = (angleDeg * Math.PI) / 180
  return [CX + R * frac * Math.cos(a), CY + R * frac * Math.sin(a)]
}

// A 3-axis radar. The polygon's shape reads purity at a glance: a spike toward
// one vertex is focused (high power); a fat centred triangle is diluted.
export default function RadarPanel({ artifact }) {
  if (!artifact) {
    return (
      <section className="panel radar-panel">
        <div className="panel-head"><h2>Holiness profile</h2></div>
        <p className="empty-note">Select a relic to see its profile.</p>
      </section>
    )
  }

  const color = AXIS_COLOR[artifact.dominant]
  const valPts = AXES.map((ax, i) => pt(ANGLES[i], Math.max(0, Math.min(10, artifact.v[ax.key])) / 10))
  const areaPoints = valPts.map((p) => p.join(',')).join(' ')

  return (
    <section className="panel radar-panel">
      <div className="panel-head">
        <h2>Holiness profile</h2>
        <p className="panel-sub">{artifact.emoji} {artifact.name}</p>
      </div>

      <div className="radar-wrap">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="radar-svg" role="img"
             aria-label={`Holiness profile: holy ${artifact.v.holy}, other ${artifact.v.other}, occult ${artifact.v.occult}`}>
          {LEVELS.map((l, li) => (
            <polygon key={li} className="radar-grid"
              points={ANGLES.map((ang) => pt(ang, l).join(',')).join(' ')} />
          ))}
          {ANGLES.map((ang, i) => {
            const [x, y] = pt(ang, 1)
            return <line key={i} className="radar-spoke" x1={CX} y1={CY} x2={x} y2={y} />
          })}
          <polygon className="radar-area" points={areaPoints}
            style={{ fill: color, stroke: color }} />
          {valPts.map((p, i) => (
            <circle key={i} className="radar-dot" cx={p[0]} cy={p[1]} r="4.5" style={{ fill: color }} />
          ))}
          {AXES.map((ax, i) => {
            const [x, y] = pt(ANGLES[i], 1.24)
            return (
              <text key={ax.key} className="radar-axis" x={x} y={y}
                style={{ fill: AXIS_COLOR[ax.key] }}>{ax.short}</text>
            )
          })}
        </svg>
      </div>

      <div className="radar-rows">
        {AXES.map((ax) => (
          <div key={ax.key} className="radar-row">
            <span className="rr-dot" style={{ background: AXIS_COLOR[ax.key] }} />
            <span className="rr-label">{ax.label}</span>
            <span className="rr-bar">
              <span className="rr-fill" style={{ width: `${(artifact.v[ax.key] / 10) * 100}%`, background: AXIS_COLOR[ax.key] }} />
            </span>
            <span className="rr-val">{artifact.v[ax.key]}</span>
          </div>
        ))}
      </div>

      <div className="radar-stats">
        <div className="rs"><span className="rs-l">Magnitude</span><span className="rs-v">{fmt2(artifact.mag)}</span></div>
        <div className="rs"><span className="rs-l">Purity</span><span className="rs-v">{fmt2(artifact.purity)}</span></div>
        <div className="rs"><span className="rs-l">Power</span><span className="rs-v big">{fmt1(artifact.power)}</span></div>
        <div className="rs tier"><TierBadge tier={artifact.tier} /></div>
      </div>
    </section>
  )
}
