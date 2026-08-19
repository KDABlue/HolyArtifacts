import { AXES } from '../lib/power.js'
import { AXIS_COLOR } from '../lib/colors.js'

// Shared identity key for the spatial plots. A legend is always present for the
// three traditions so identity never rests on colour alone.
export default function Legend() {
  return (
    <div className="legend" role="list">
      {AXES.map((ax) => (
        <span key={ax.key} className="lg-item" role="listitem">
          <span className="lg-dot" style={{ background: AXIS_COLOR[ax.key] }} />
          {ax.label}
        </span>
      ))}
    </div>
  )
}
