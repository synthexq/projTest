import { useState } from "react";

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [date, setDate] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title) return;

    addTask({
      id: Date.now(),
      title,
      priority,
      date,
      completed: false,
      createdAt: new Date().toISOString(),
    });

    setTitle("");
    setDate("");
  };

  return (
    <form className="card" onSubmit={submit}>
      <input
        placeholder="Нова задача..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="low">Низькій</option>
        <option value="medium">Середній</option>
        <option value="high">Високий</option>
      </select>

      <button>Додати</button>
    </form>
  );
}
