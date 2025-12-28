export default function Stats({ tasks }) {
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;

  return (
    <div className="card">
      <h3>📊 Статистика</h3>
      <p>Усього завдань: {total}</p>
      <p>Виконано: {completed}</p>
      <progress value={completed} max={total || 1} />
    </div>
  );
}
