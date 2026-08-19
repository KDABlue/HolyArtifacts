import { useRef, useState } from 'react'
import { AXIS_COLOR } from '../lib/colors.js'
import { fmt1, fmt2 } from '../lib/format.js'

const W = 360
const H = 300
const PAD = { l: 42, r: 14, t: 14, b: 40 }
const PW = W - PAD.l - PAD.r
const PH = H - PAD.t - PAD.b

// Raw magnitude (x) against adjusted power (y). Since power = magnitude x purity
// and purity <= 1, every relic sits on or below the diagonal. The vertical gap
// down from the line is exactly the purity penalty -- drawn out for the
// selected relic.
export default function AdjustmentScatter({ data, selectedId, onSelect }) {
  const wrapRef = useRef(null)
  const [hoverId, setHoverId] = useState(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const maxMag = data.reduce((m, a) => Math.max(m, a.mag), 0)
  const xMax = Math.max(10, Math.ceil(maxMag))
  const yMax = 10

  const sx = (m) => PAD.l + (m / xMax) * PW
  const sy = (p) => PAD.t + PH - (p / yMax) * PH

  const xTicks = []
  for (let t = 0; t <= xMax; t += 2) xTicks.push(t)
  const yTicks = [0, 2, 4, 6, 8, 10]

  const diagEnd = Math.min(xMax, yMax)
  const ordered = [...data].sort((a, b) => (a.id === selectedId ? 1 : b.id === selectedId ? -1 : 0))
  const hovered = data.find((a) => a.id === hoverId)
  const selected = data.find((a) => a.id === selectedId)

  function onMove(e) {
    const r = wrapRef.current.getBoundingClientRect()
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
  }

  return (
    <section className="panel scatter-panel">
      <div className="panel-head">
        <h2>The purity penalty</h2>
        <p className="panel-sub">Raw magnitude vs adjusted power</p>
      </div>

      <div className="chart-wrap" ref={wrapRef} onMouseMove={onMove}>
        <svg viewBox={`0 0 ${W} ${H}`} className="scatter-svg" role="img"
             aria-label="Scatter plot of raw magnitude against adjusted power for every relic">
          {yTicks.map((t) => (
            <g key={'y' + t}>
              <line className="ax-grid" x1={PAD.l} y1={sy(t)} x2={W - PAD.r} y2={sy(t)} />
              <text className="ax-tick" x={PAD.l - 8} y={sy(t) + 3} textAnchor="end">{t}</text>
            </g>
          ))}
          {xTicks.map((t) => (
            <text key={'x' + t} className="ax-tick" x={sx(t)} y={H - PAD.b + 16} textAnchor="middle">{t}</text>
          ))}

          {/* reference: power == magnitude (a perfectly pure relic) */}
          <line className="diag" x1={sx(0)} y1={sy(0)} x2={sx(diagEnd)} y2={sy(diagEnd)} />
          <text className="diag-label" x={sx(diagEnd) - 4} y={sy(diagEnd) - 6} textAnchor="end">pure: power = ‖v‖</text>

          <line className="ax-line" x1={PAD.l} y1={sy(0)} x2={W - PAD.r} y2={sy(0)} />
          <line className="ax-line" x1={PAD.l} y1={PAD.t} x2={PAD.l} y2={sy(0)} />

          {selected && selected.tot > 0 && (
            <line className="penalty" x1={sx(selected.mag)} y1={sy(selected.power)} x2={sx(selected.mag)} y2={sy(selected.mag)} />
          )}

          {ordered.map((a) => {
            const sel = a.id === selectedId
            return (
              <circle key={a.id}
                cx={sx(a.mag)} cy={sy(a.power)} r={sel ? 7 : 5}
                className={'sc-dot' + (sel ? ' sel' : '')}
                style={{ fill: AXIS_COLOR[a.dominant] }}
                onMouseEnter={() => setHoverId(a.id)}
                onMouseLeave={() => setHoverId(null)}
                onClick={() => onSelect(a.id)} />
            )
          })}

          <text className="ax-title" x={PAD.l + PW / 2} y={H - 4} textAnchor="middle">Raw magnitude ‖v‖</text>
          <text className="ax-title" transform={`translate(12 ${PAD.t + PH / 2}) rotate(-90)`} textAnchor="middle">Adjusted power</text>
        </svg>

        {hovered && (
          <div className="tooltip" style={{ left: pos.x, top: pos.y }}>
            <div className="tt-title">{hovered.emoji} {hovered.name}</div>
            <div className="tt-row">magnitude {fmt2(hovered.mag)} → power {fmt1(hovered.power)}</div>
            <div className="tt-row">penalty −{fmt2(hovered.mag - hovered.power)}</div>
          </div>
        )}
      </div>
      <p className="chart-caption">The drop from the line is power lost to being spread across traditions.</p>
    </section>
  )
}
