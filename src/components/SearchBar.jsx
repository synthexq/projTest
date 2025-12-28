export default function SearchBar({ value, onChange }) {
  return (
    <input
      placeholder="Пошук задач..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
