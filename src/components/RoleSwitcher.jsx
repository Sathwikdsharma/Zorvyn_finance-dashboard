import { useStore } from "../store/useStore";

export default function RoleSwitcher() {
  const { role, setRole, theme } = useStore();

  return (
    <div className="flex justify-end">
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className={`px-3 py-1 rounded ${
          theme === "dark"
            ? "bg-slate-800 text-white"
            : "bg-white text-black border border-gray-300"
        }`}
      >
        <option value="Viewer">Viewer</option>
        <option value="Admin">Admin</option>
      </select>
    </div>
  );
}