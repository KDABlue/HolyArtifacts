import { AXIS_COLOR } from '../lib/colors.js'
import { fmt1 } from '../lib/format.js'

// Horizontal bar chart of adjusted power, strongest first. Length carries the
// value; colour carries the dominant tradition; the row is the hit target and
// selecting it drives the radar + formula panels.
export default function Leaderboard({ ranked, selectedId, onSelect }) {
  const max = ranked.length ? ranked[0].power : 1

  return (
    <section className="panel leaderboard">
      <div className="panel-head">
        <h2>Power leaderboard</h2>
        <p className="panel-sub">Adjusted power — click any relic to inspect it</p>
      </div>

      {ranked.length === 0 ? (
        <p className="empty-note">No artifacts. Add one below, or reset the catalogue.</p>
      ) : (
        <div className="lb-scroll">
          <ul className="lb-list">
            {ranked.map((a, i) => {
              const w = max > 0 ? Math.max(1.5, (a.power / max) * 100) : 0
              const color = AXIS_COLOR[a.dominant]
              const cls =
                'lb-row' +
                (a.id === selectedId ? ' sel' : '') +
                (a.tier.key === 'legendary' ? ' legendary' : '')
              return (
                <li key={a.id}>
                  <button
                    type="button"
                    className={cls}
                    onClick={() => onSelect(a.id)}
                    title={`${a.name} · power ${fmt1(a.power)} · ${a.tier.name}`}
                  >
                    <span className="lb-rank">{i + 1}</span>
                    <span className="lb-emoji" aria-hidden="true">{a.emoji}</span>
                    <span className="lb-name">{a.name}</span>
                    <span className="lb-track">
                      <span className="lb-bar" style={{ width: `${w}%`, background: color }} />
                    </span>
                    <span className="lb-val">{fmt1(a.power)}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}
