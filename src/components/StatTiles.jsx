import { fmt1 } from '../lib/format.js'

export default function StatTiles({ analyzed, onSelect }) {
  const count = analyzed.length
  const strongest = analyzed.reduce((m, a) => (a.power > (m ? m.power : -1) ? a : m), null)
  const avg = count ? analyzed.reduce((s, a) => s + a.power, 0) / count : 0
  const legendary = analyzed.filter((a) => a.tier.key === 'legendary').length

  return (
    <section className="stat-tiles">
      <button
        type="button"
        className="tile hero"
        onClick={() => strongest && onSelect(strongest.id)}
        disabled={!strongest}
      >
        <span className="tile-label">Most powerful relic</span>
        <span className="tile-hero">{strongest ? fmt1(strongest.power) : '—'}</span>
        <span className="tile-sub">
          {strongest ? `${strongest.emoji} ${strongest.name}` : 'Nothing catalogued'}
        </span>
      </button>

      <div className="tile">
        <span className="tile-label">Artifacts catalogued</span>
        <span className="tile-value">{count}</span>
        <span className="tile-sub">across four traditions</span>
      </div>

      <div className="tile">
        <span className="tile-label">Average power</span>
        <span className="tile-value">{fmt1(avg)}</span>
        <span className="tile-sub">mean adjusted score</span>
      </div>

      <div className="tile">
        <span className="tile-label">Legendary relics</span>
        <span className="tile-value">{legendary}</span>
        <span className="tile-sub">pure &amp; maxed</span>
      </div>
    </section>
  )
}
