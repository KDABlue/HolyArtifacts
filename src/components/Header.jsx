export default function Header({ count }) {
  return (
    <header className="site-header">
      <div className="eyebrow">Relic Index · {count} artifact{count === 1 ? '' : 's'} catalogued</div>
      <h1 className="title">Holy Artifacts</h1>
      <p className="subtitle">
        A field guide to sacred, profane, and frankly ridiculous power — each relic
        measured by its holiness vector, adjusted for purity, then ranked and plotted live.
      </p>
    </header>
  )
}
