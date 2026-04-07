import ResultItem from './ResultItem'
import './ResultsList.css'

function ResultsList({ filteredResults }) {
  return (
    <div className="content__frame">
      <div className="content__topbar">
        <div>
          <p className="section-label">Set overzicht</p>
          <h2>Beschikbare LEGO-sets</h2>
        </div>
        <p className="result-count">
          {filteredResults.length === 1
            ? '1 resultaat'
            : `${filteredResults.length} resultaten`}
        </p>
      </div>

      {filteredResults.length === 0 ? (
        <div className="empty-state">
          Geen LEGO-sets gevonden voor deze zoekopdracht.
        </div>
      ) : (
        <div className="results-grid">
          {filteredResults.map((set) => (
            <ResultItem key={set.setNumber} set={set} />
          ))}
        </div>
      )}
    </div>
  )
}

export default ResultsList