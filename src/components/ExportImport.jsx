export default function ExportImport({ tasks, setTasks }) {
  const exportData = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "smart-planner.json";
    a.click();
  };

  const importData = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setTasks(JSON.parse(reader.result));
    };
    reader.readAsText(file);
  };

  return (
    <div className="card">
      <button onClick={exportData}>📤 Экспорт</button>
      <input type="file" accept=".json" onChange={importData} />
    </div>
  );
}
