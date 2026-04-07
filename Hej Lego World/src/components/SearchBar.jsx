import './SearchBar.css'

function SearchBar({ value, onSearch }) {
  return (
    <section className="panel panel--yellow">
      <div className="panel__studs">
        <span />
        <span />
        <span />
        <span />
      </div>
      <h2>Zoeken</h2>
      <label className="label" htmlFor="searchInput">
        Zoek op naam of setnummer
      </label>
      <input
        id="searchInput"
        className="search-input"
        type="text"
        value={value}
        onChange={(event) => onSearch(event.target.value)}
        placeholder="Bijv. castle, ghost, 10332..."
      />
      <p className="helper-text">
        Typ in het veld en filter direct door de beschikbare sets.
      </p>
    </section>
  )
}

export default SearchBar