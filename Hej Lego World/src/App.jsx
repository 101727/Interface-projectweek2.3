import { useState } from 'react'
import './App.css'
import { sets } from './data/legoSets'
import { filterSets } from './utils/filterSets'
import SearchBar from './components/SearchBar'
import ResultsList from './components/ResultsList'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredResults, setFilteredResults] = useState(sets)

  function handleSearch(nextSearchTerm) {
    setSearchTerm(nextSearchTerm)
    setFilteredResults(filterSets(sets, nextSearchTerm))
  }

  return (
    <>
      <div className="poster-bg" />

      <div className="app-shell">
        <header className="hero">
          <div className="hero__left">
            <p className="hero__eyebrow">Hej Lego World</p>
            <h1>Kiosk</h1>
            <p className="hero__text">
              Ontdek bouwsets. Zoek op naam of setnummer en bekijk direct het
              overzicht.
            </p>
            <p className="hero__zone">Zone: Fire Mountain</p>
          </div>
        </header>

        <main className="layout">
          <aside className="sidebar">
            <SearchBar value={searchTerm} onSearch={handleSearch} />
          </aside>

          <section className="content">
            <ResultsList filteredResults={filteredResults} />
          </section>
        </main>
      </div>
    </>
  )
}

export default App
