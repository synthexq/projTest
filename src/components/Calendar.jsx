export default function Calendar({ tasks }) {
  const grouped = tasks.reduce((acc, task) => {
    if (!task.date) return acc;
    acc[task.date] = acc[task.date] || [];
    acc[task.date].push(task);
    return acc;
  }, {});

  return (
    <div className="card">
      <h3>📅 Календар</h3>
      {Object.keys(grouped).map((date) => (
        <div key={date}>
          <strong>{date}</strong>
          <ul>
            {grouped[date].map((t) => (
              <li key={t.id}>{t.title}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
