const R = 26
const ring = Array.from({ length: 6 }, (_, k) => {
  const a = (k * 60) * Math.PI / 180
  return [100 + R * Math.cos(a), 100 + R * Math.sin(a)]
})
const circles = [[100, 100], ...ring]

// Ambient decoration only: drifting purple glows plus a faint rotating
// flower-of-life mandala. Purely aesthetic, hidden from assistive tech.
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      <div className="glow glow-c" />
      <svg className="mandala" viewBox="0 0 200 200">
        <g fill="none" stroke="currentColor" strokeWidth="0.5">
          {circles.map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r={R} />)}
          <circle cx="100" cy="100" r={R * 2} />
          <circle cx="100" cy="100" r={R * 3} />
        </g>
      </svg>
    </div>
  )
}
