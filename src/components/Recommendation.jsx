import { smartSort } from "../utils/smartSort";

export default function Recommendations({ tasks }) {
  const today = smartSort(tasks).slice(0, 3);

  if (!today.length) return null;

  return (
    <div className="card">
      <h3>🧠 Рекомендуємо на сьогодні</h3>
      <ul>
        {today.map((t) => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}
