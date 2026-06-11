import './index.css'

const SearchBar = props => {
  const {searchInput, onChangeSearch} = props

  return (
    <input
      type="search"
      className="search-input"
      placeholder="Search tasks..."
      value={searchInput}
      onChange={event => onChangeSearch(event.target.value)}
    />
  )
}

export default SearchBar