import { Search, X } from 'lucide-react';

function SearchBar({ value, onChange, onSubmit }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(value);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit} role="search">
      <Search className="search-icon" size={22} aria-hidden="true" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        type="search"
        inputMode="search"
        autoComplete="off"
        spellCheck="false"
        placeholder="Search Dutch word..."
        aria-label="Search Dutch word"
      />
      {value && (
        <button className="icon-button" type="button" onClick={() => onChange('')} aria-label="Clear search">
          <X size={20} aria-hidden="true" />
        </button>
      )}
      <button className="icon-button submit-button" type="submit" aria-label="Search Dutch word">
        <Search size={20} aria-hidden="true" />
      </button>
    </form>
  );
}

export default SearchBar;
