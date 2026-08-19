import { useMemo, useRef, useState } from 'react'
import { analyze, AXES, dominantAxis } from '../lib/power.js'
import { AXIS_COLOR } from '../lib/colors.js'
import { fmt1, fmt2 } from '../lib/format.js'
import TierBadge from './TierBadge.jsx'

const EMOJI = ['🔮', '✝️', '🕉️', '☪️', '🪬', '🕎', '⭐', '🗿', '📿', '🧿', '⚗️', '🏺', '💀', '🐉', '🌙', '🍷']
const START = { holy: 5, other: 3, occult: 2 }

// Live authoring surface: every slider drag re-scores the preview instantly, so
// the metric is legible while you build. Supports an uploaded image or an emoji.
export default function AddArtifactForm({ onAdd }) {
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('🔮')
  const [image, setImage] = useState(null)
  const [v, setV] = useState(START)
  const fileRef = useRef(null)

  const preview = useMemo(
    () => analyze({ id: 'preview', name: name.trim() || 'New relic', emoji, image, v }),
    [name, emoji, image, v],
  )

  const setAxis = (key, val) => setV((prev) => ({ ...prev, [key]: Number(val) }))

  function onFile(e) {
    const f = e.target.files && e.target.files[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => setImage(String(reader.result))
    reader.readAsDataURL(f)
  }

  function clearImage() {
    setImage(null)
    if (fileRef.current) fileRef.current.value = ''
  }

  function surprise() {
    const r = () => Math.floor(Math.random() * 11)
    setV({ holy: r(), other: r(), occult: r() })
    setEmoji(EMOJI[Math.floor(Math.random() * EMOJI.length)])
  }

  function submit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    const dom = dominantAxis(v)
    const category = dom === 'holy' ? 'abrahamic' : dom
    onAdd({ name: trimmed, emoji: emoji || '🔮', image, v: { ...v }, category, blurb: '' })
    setName('')
    setV(START)
    clearImage()
  }

  return (
    <section className="add-form-section">
      <div className="panel-head">
        <h2>Consecrate a new artifact</h2>
        <p className="panel-sub">Give it a name, a face, and three holiness readings — watch it score in real time.</p>
      </div>

      <form className="add-form" onSubmit={submit}>
        <div className="af-fields">
          <label className="af-field">
            <span className="af-label">Name</span>
            <input className="af-input" type="text" value={name} maxLength={48}
              placeholder="e.g. The Sacred Stapler" onChange={(e) => setName(e.target.value)} />
          </label>

          <div className="af-field">
            <span className="af-label">Icon</span>
            <div className="af-icon-row">
              <input className="af-emoji" type="text" value={emoji} maxLength={4}
                onChange={(e) => setEmoji(e.target.value)} aria-label="Emoji icon" />
              <div className="emoji-picks">
                {EMOJI.map((em) => (
                  <button type="button" key={em} className={'emoji-pick' + (em === emoji ? ' on' : '')}
                    onClick={() => setEmoji(em)}>{em}</button>
                ))}
              </div>
            </div>
            <div className="af-upload">
              <input ref={fileRef} id="af-file" className="af-file" type="file" accept="image/*" onChange={onFile} />
              <label htmlFor="af-file" className="af-file-btn">Upload image…</label>
              {image && <button type="button" className="af-clear" onClick={clearImage}>Use emoji instead</button>}
            </div>
          </div>

          <div className="af-sliders">
            {AXES.map((ax) => (
              <label key={ax.key} className="af-slider">
                <span className="afs-top">
                  <span className="afs-name" style={{ color: AXIS_COLOR[ax.key] }}>{ax.label}</span>
                  <span className="afs-val">{v[ax.key]}</span>
                </span>
                <input type="range" min={0} max={10} step={1} value={v[ax.key]}
                  style={{ accentColor: AXIS_COLOR[ax.key] }}
                  onChange={(e) => setAxis(ax.key, e.target.value)} />
                <span className="afs-hint">{ax.blurb}</span>
              </label>
            ))}
          </div>

          <div className="af-actions">
            <button type="button" className="btn-ghost" onClick={surprise}>🎲 Surprise me</button>
            <button type="submit" className="btn-primary" disabled={!name.trim()}>Add to catalogue</button>
          </div>
        </div>

        <aside className="af-preview" style={{ '--accent': AXIS_COLOR[preview.dominant] }}>
          <span className="af-preview-tag">Live preview</span>
          <div className={'preview-card' + (preview.tier.key === 'legendary' ? ' legendary' : '')}>
            <div className="pc-media">
              {image ? <img src={image} alt="" /> : <span className="pc-emoji">{emoji || '🔮'}</span>}
            </div>
            <div className="pc-name">{preview.name}</div>
            <TierBadge tier={preview.tier} />
            <div className="pc-hero">{fmt1(preview.power)}</div>
            <div className="pc-hero-l">adjusted power</div>
            <div className="pc-stats">
              <span>‖v‖ {fmt2(preview.mag)}</span>
              <span>purity {fmt2(preview.purity)}</span>
            </div>
          </div>
        </aside>
      </form>
    </section>
  )
}
