import "./SearchBar.css";

export default function SearchBar() {
  return (
    <div className="search-bar">
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#6D94C5"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="8" />
        <path d="M16 16L23 23" />
      </svg>

      <input
        type="search"
        placeholder="Szukaj"
        aria-label="Szukaj"
      />
    </div>
  );
}