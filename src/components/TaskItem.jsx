export default function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className="card">
      <h3 style={{ textDecoration: task.completed ? "line-through" : "none" }}>
        {task.title}
      </h3>
      <small>Приорітет: {task.priority}</small>
      <div style={{ marginTop: "8px" }}>
        <button onClick={() => toggleTask(task.id)}>
          {task.completed ? "Вернуть" : "Готово"}
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          style={{ marginLeft: "8px", background: "#ef4444" }}
        >
          Видалити
        </button>
      </div>
    </div>
  );
}
