import "./SearchBar.css";

export default function SearchBar({ value, onChange }) {
  return (
    <label className="searchbar">
      <span className="searchbar-label">Buscar por título</span>
      <input type="search" value={value} placeholder="Buscar por título..."
        onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
