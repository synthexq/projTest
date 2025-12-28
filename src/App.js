import { useState, useEffect } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { smartSort } from "./utils/smartSort";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TastList.jsx";
import ThemeToggle from "./components/ThemeToggle";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import Calendar from "./components/Calendar";
import Stats from "./components/Stats";
import ExportImport from "./components/ExportImport";
import Recommendations from "./components/Recommendation.jsx";

import "./styles/theme.css";

function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [theme, setTheme] = useLocalStorage("theme", "light");

  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  const addTask = (task) => setTasks([...tasks, task]);
  const toggleTask = (id) =>
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const filtered = smartSort(tasks).filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchesPriority =
      priorityFilter === "all" || t.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="container">
      <ThemeToggle theme={theme} setTheme={setTheme} />
      <h1>Планувальщик завдань</h1>

      <TaskForm addTask={addTask} />
      <SearchBar value={search} onChange={setSearch} />
      <Filters priority={priorityFilter} setPriority={setPriorityFilter} />

      <Recommendations tasks={tasks} />

      <TaskList
        tasks={filtered}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        setTasks={setTasks}
      />

      <Calendar tasks={tasks} />
      <Stats tasks={tasks} />
    </div>
  );
}

export default App;
