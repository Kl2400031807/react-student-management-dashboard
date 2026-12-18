import { Search } from 'lucide-react';

function SearchBar({
  value = '',
  onChange,
  placeholder = 'Search students by name, email, or course...',
}) {
  return (
    <div className="search-bar">
      <Search size={16} className="search-bar-icon" aria-hidden="true" />
      <input
        type="search"
        className="search-bar-input"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </div>
  );
}

export default SearchBar;
