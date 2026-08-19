import { AXES } from '../lib/power.js'
import { AXIS_COLOR } from '../lib/colors.js'
import { fmt1, fmt2 } from '../lib/format.js'
import TierBadge from './TierBadge.jsx'

export default function ArtifactCard({ a, selected, onSelect, onRemove }) {
  const accent = AXIS_COLOR[a.dominant]
  return (
    <article
      className={'card' + (selected ? ' sel' : '') + (a.tier.key === 'legendary' ? ' legendary' : '')}
      style={{ '--accent': accent }}
      onClick={() => onSelect(a.id)}
    >
      <button
        type="button"
        className="card-del"
        title="Remove from catalogue"
        aria-label={`Remove ${a.name}`}
        onClick={(e) => { e.stopPropagation(); onRemove(a.id) }}
      >
        ×
      </button>

      <div className="card-media">
        {a.image
          ? <img src={a.image} alt="" />
          : <span className="card-emoji" aria-hidden="true">{a.emoji}</span>}
      </div>

      <div className="card-body">
        <div className="card-top">
          <h3 className="card-name">{a.name}</h3>
          <TierBadge tier={a.tier} size="sm" />
        </div>
        {a.blurb && <p className="card-blurb">{a.blurb}</p>}

        <div className="card-vec">
          {AXES.map((ax) => (
            <span key={ax.key} className="vchip" style={{ '--c': AXIS_COLOR[ax.key] }}>
              <span className="vchip-k">{ax.short}</span>
              <span className="vchip-v">{a.v[ax.key]}</span>
            </span>
          ))}
        </div>

        <div className="card-stats">
          <div className="cstat"><span className="cs-l">Power</span><span className="cs-v big">{fmt1(a.power)}</span></div>
          <div className="cstat"><span className="cs-l">Magnitude</span><span className="cs-v">{fmt2(a.mag)}</span></div>
          <div className="cstat"><span className="cs-l">Purity</span><span className="cs-v">{fmt2(a.purity)}</span></div>
        </div>
      </div>
    </article>
  )
}
