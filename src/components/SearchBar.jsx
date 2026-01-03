const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      className="search"
      placeholder="Search paste..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default SearchBar;
