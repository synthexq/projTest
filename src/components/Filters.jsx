export default function Filters({ priority, setPriority }) {
  return (
    <select value={priority} onChange={(e) => setPriority(e.target.value)}>
      <option value="all">Усі</option>
      <option value="low">Низькій</option>
      <option value="medium">Середній</option>
      <option value="high">Високий</option>
    </select>
  );
}
