import { useRef, useState } from 'react'
import { AXIS_COLOR, LEGENDARY } from '../lib/colors.js'
import { fmt1 } from '../lib/format.js'
import Legend from './Legend.jsx'

const W = 360
const H = 322
const TOP = [180, 32]    // Holy
const LEFT = [30, 296]   // Other Faiths
const RIGHT = [330, 296] // Witchcraft

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const bary = (sh, so, sw) => [
  sh * TOP[0] + so * LEFT[0] + sw * RIGHT[0],
  sh * TOP[1] + so * LEFT[1] + sw * RIGHT[1],
]

// Constant-share gridlines, three families (one parallel to each edge).
const GRID = []
for (const k of [0.25, 0.5, 0.75]) {
  GRID.push([mix(LEFT, TOP, k), mix(RIGHT, TOP, k)])   // constant holy
  GRID.push([mix(TOP, LEFT, k), mix(RIGHT, LEFT, k)])  // constant other
  GRID.push([mix(TOP, RIGHT, k), mix(LEFT, RIGHT, k)]) // constant occult
}

// Every relic placed by its holiness *mix*. Corners are pure single-tradition
// relics; the centre is a perfectly diluted one. Dot size = adjusted power,
// so the pattern makes the purity rule visible: big dots hug the corners.
export default function TernaryPlot({ data, selectedId, onSelect }) {
  const wrapRef = useRef(null)
  const [hoverId, setHoverId] = useState(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const points = data.filter((a) => a.tot > 0)
  const maxPow = points.reduce((m, a) => Math.max(m, a.power), 0) || 1
  const ordered = [...points].sort((a, b) => (a.id === selectedId ? 1 : b.id === selectedId ? -1 : 0))
  const hovered = points.find((a) => a.id === hoverId)

  function onMove(e) {
    const r = wrapRef.current.getBoundingClientRect()
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
  }

  return (
    <section className="panel ternary-panel">
      <div className="panel-head">
        <h2>Tradition map</h2>
        <p className="panel-sub">Position = holiness mix · size = power · corners are pure</p>
      </div>
      <Legend />

      <div className="chart-wrap" ref={wrapRef} onMouseMove={onMove}>
        <svg viewBox={`0 0 ${W} ${H}`} className="ternary-svg" role="img"
             aria-label="Ternary plot of every relic by its share of holy, other-faith, and witchcraft power">
          <polygon className="tern-frame" points={`${TOP} ${LEFT} ${RIGHT}`} />
          {GRID.map((g, i) => (
            <line key={i} className="tern-grid" x1={g[0][0]} y1={g[0][1]} x2={g[1][0]} y2={g[1][1]} />
          ))}

          {ordered.map((a) => {
            const s = a.tot
            const [x, y] = bary(a.v.holy / s, a.v.other / s, a.v.occult / s)
            const r = 4 + (a.power / maxPow) * 9
            const sel = a.id === selectedId
            const leg = a.tier.key === 'legendary'
            return (
              <g key={a.id} className={'tern-node' + (sel ? ' sel' : '')}
                 onMouseEnter={() => setHoverId(a.id)}
                 onMouseLeave={() => setHoverId(null)}
                 onClick={() => onSelect(a.id)}>
                {leg && <circle cx={x} cy={y} r={r + 3.5} className="tern-legendary" style={{ stroke: LEGENDARY }} />}
                <circle cx={x} cy={y} r={r} className="tern-dot" style={{ fill: AXIS_COLOR[a.dominant] }} />
                {sel && <circle cx={x} cy={y} r={r + 2} className="tern-sel-ring" />}
              </g>
            )
          })}

          <text className="tern-corner" x={TOP[0]} y={TOP[1] - 12} style={{ fill: AXIS_COLOR.holy }}>Holy</text>
          <text className="tern-corner anchor-start" x={LEFT[0] - 6} y={LEFT[1] + 20} style={{ fill: AXIS_COLOR.other }}>Other Faiths</text>
          <text className="tern-corner anchor-end" x={RIGHT[0] + 6} y={RIGHT[1] + 20} style={{ fill: AXIS_COLOR.occult }}>Witchcraft</text>
        </svg>

        {hovered && (
          <div className="tooltip" style={{ left: pos.x, top: pos.y }}>
            <div className="tt-title">{hovered.emoji} {hovered.name}</div>
            <div className="tt-row">H {hovered.v.holy} · O {hovered.v.other} · W {hovered.v.occult}</div>
            <div className="tt-row"><b>{fmt1(hovered.power)}</b> power · {hovered.tier.name}</div>
          </div>
        )}
      </div>
      <p className="chart-caption">Corners = focused (high power) · centre = diluted (weak).</p>
    </section>
  )
}
