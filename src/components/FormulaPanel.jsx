import { fmt1, fmt2 } from '../lib/format.js'

export default function FormulaPanel({ artifact }) {
  if (!artifact) {
    return (
      <section className="panel formula-panel">
        <div className="panel-head"><h2>How power is scored</h2></div>
        <p className="empty-note">Select a relic to see the numbers worked through.</p>
      </section>
    )
  }

  const { v, mag, purity, power, tot } = artifact

  return (
    <section className="panel formula-panel">
      <div className="panel-head">
        <h2>How power is scored</h2>
        <p className="panel-sub">{artifact.emoji} {artifact.name}</p>
      </div>

      <div className="formula">
        <div className="frow">
          <span className="fname">Magnitude</span>
          <span className="fexpr">‖v‖ = √(H² + O² + W²)</span>
          <span className="fplug">= √({v.holy}² + {v.other}² + {v.occult}²) = <b>{fmt2(mag)}</b></span>
        </div>
        <div className="frow">
          <span className="fname">Purity</span>
          <span className="fexpr">P = ‖v‖² ÷ (H + O + W)²</span>
          <span className="fplug">= {fmt2(mag * mag)} ÷ {tot}² = <b>{fmt2(purity)}</b></span>
        </div>
        <div className="frow total">
          <span className="fname">Power</span>
          <span className="fexpr">‖v‖ × P</span>
          <span className="fplug">= {fmt2(mag)} × {fmt2(purity)} = <b>{fmt1(power)}</b></span>
        </div>
      </div>

      <p className="formula-note">
        Purity rewards <strong>focus</strong>. Holiness spread thin across traditions
        dilutes power: a scattered <em>(8, 2, 2)</em> scores just <b>4.24</b>, while a
        pure <em>(10, 0, 0)</em> keeps the full <b>10.0</b>. Only a relic that is both
        maxed and pure ever reaches <strong>Legendary</strong>.
      </p>
    </section>
  )
}
