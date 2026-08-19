import { useMemo, useState } from 'react'
import { CATEGORIES } from '../lib/power.js'
import ArtifactCard from './ArtifactCard.jsx'

const SORTS = [
  { key: 'power-desc', label: 'Power ↓', cmp: (a, b) => b.power - a.power },
  { key: 'power-asc', label: 'Power ↑', cmp: (a, b) => a.power - b.power },
  { key: 'mag-desc', label: 'Magnitude ↓', cmp: (a, b) => b.mag - a.mag },
  { key: 'name', label: 'Name A–Z', cmp: (a, b) => a.name.localeCompare(b.name) },
]

// The full catalogue: a filterable, sortable, searchable grid of cards. Doubles
// as the accessible "table view" of every number the charts encode.
export default function Gallery({ analyzed, selectedId, onSelect, onRemove, onReset }) {
  const [cat, setCat] = useState('all')
  const [sort, setSort] = useState('power-desc')
  const [q, setQ] = useState('')

  const shown = useMemo(() => {
    const cmp = SORTS.find((s) => s.key === sort).cmp
    const needle = q.trim().toLowerCase()
    return analyzed
      .filter((a) => cat === 'all' || a.category === cat)
      .filter((a) => !needle || a.name.toLowerCase().includes(needle))
      .sort(cmp)
  }, [analyzed, cat, sort, q])

  return (
    <section className="gallery">
      <div className="gallery-head">
        <h2>The catalogue</h2>
        <span className="gallery-count">{shown.length} shown · {analyzed.length} total</span>
      </div>

      <div className="controls">
        <div className="filter-row">
          <button type="button" className={'chip' + (cat === 'all' ? ' on' : '')} onClick={() => setCat('all')}>All</button>
          {CATEGORIES.map((c) => (
            <button key={c.key} type="button" className={'chip' + (cat === c.key ? ' on' : '')} onClick={() => setCat(c.key)}>{c.name}</button>
          ))}
        </div>
        <div className="control-right">
          <input className="search" type="search" placeholder="Search relics…" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="sort" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by">
            {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
          <button type="button" className="btn-reset" onClick={onReset} title="Restore the original 30 relics">Reset</button>
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="empty-note">No relics match. Try a different filter or search.</p>
      ) : (
        <div className="card-grid">
          {shown.map((a) => (
            <ArtifactCard key={a.id} a={a} selected={a.id === selectedId} onSelect={onSelect} onRemove={onRemove} />
          ))}
        </div>
      )}
    </section>
  )
}
