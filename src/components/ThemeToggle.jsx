export default function ThemeToggle({ theme, setTheme }) {
  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      style={{ marginBottom: "16px" }}
    >
      {theme === "light" ? "🌙 Темна тема" : "☀️ Світла тема"}
    </button>
  );
}
