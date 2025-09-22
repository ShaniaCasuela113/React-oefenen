function SearchBar({ search, setSearch }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Zoek op titel..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  )
}

export default SearchBar
