import { useEffect, useMemo, useState } from 'react'
import { useArtifacts } from './hooks/useArtifacts.js'
import { analyze } from './lib/power.js'
import Backdrop from './components/Backdrop.jsx'
import Header from './components/Header.jsx'
import StatTiles from './components/StatTiles.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import TernaryPlot from './components/TernaryPlot.jsx'
import AdjustmentScatter from './components/AdjustmentScatter.jsx'
import RadarPanel from './components/RadarPanel.jsx'
import FormulaPanel from './components/FormulaPanel.jsx'
import AddArtifactForm from './components/AddArtifactForm.jsx'
import Gallery from './components/Gallery.jsx'

export default function App() {
  const { artifacts, add, remove, reset } = useArtifacts()
  const [selectedId, setSelectedId] = useState(null)

  const analyzed = useMemo(() => artifacts.map(analyze), [artifacts])
  const ranked = useMemo(() => [...analyzed].sort((a, b) => b.power - a.power), [analyzed])

  // Always resolve to a concrete subject so the detail panels are never blank.
  const selected = useMemo(
    () => analyzed.find((a) => a.id === selectedId) || ranked[0] || null,
    [analyzed, ranked, selectedId],
  )

  useEffect(() => {
    if (selected && selected.id !== selectedId) setSelectedId(selected.id)
  }, [selected, selectedId])

  function handleAdd(a) {
    const id = add(a)
    setSelectedId(id)
  }

  const selId = selected ? selected.id : null

  return (
    <>
      <Backdrop />
      <div className="app">
        <Header count={artifacts.length} />
        <StatTiles analyzed={analyzed} onSelect={setSelectedId} />

        <section className="dash">
          <Leaderboard ranked={ranked} selectedId={selId} onSelect={setSelectedId} />
          <TernaryPlot data={analyzed} selectedId={selId} onSelect={setSelectedId} />
          <RadarPanel artifact={selected} />
          <AdjustmentScatter data={analyzed} selectedId={selId} onSelect={setSelectedId} />
          <FormulaPanel artifact={selected} />
        </section>

        <AddArtifactForm onAdd={handleAdd} />

        <Gallery
          analyzed={analyzed}
          selectedId={selId}
          onSelect={setSelectedId}
          onRemove={remove}
          onReset={reset}
        />

        <footer className="site-footer">
          <span>Holy Artifacts · a purely fictional index of sacred &amp; profane power.</span>
          <span>Power = ‖v‖ × purity · your catalogue lives in this browser.</span>
        </footer>
      </div>
    </>
  )
}
