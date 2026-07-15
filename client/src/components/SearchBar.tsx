interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="search-bar">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </svg>
      <span className="sr-only">Search keycaps</span>
      <input
        type="search"
        placeholder="Search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <span className="search-shortcut">⌘ K</span>
    </label>
  );
}
