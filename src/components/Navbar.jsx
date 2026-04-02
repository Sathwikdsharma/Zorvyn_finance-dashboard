import { useStore } from "../store/useStore";

export default function Navbar() {
  const { theme, toggleTheme } = useStore();

  return (
    <div className="flex justify-between items-center mb-4">

      <h1 className="text-2xl font-bold">
        
      </h1>

      <div className="flex items-center gap-4">
        <p className={theme === "dark" ? "text-gray-300" : "text-gray-700"}>
          Welcome 
        </p>

        <button
          onClick={toggleTheme}
          className={`px-3 py-1 rounded-lg transition ${
            theme === "dark"
              ? "bg-white/10 hover:bg-white/20 text-white"
              : "bg-gray-200 hover:bg-gray-300 text-black"
          }`}
        >
          {theme === "dark" ? "🌙 " : "🔆 "}
        </button>
      </div>
    </div>
  );
}