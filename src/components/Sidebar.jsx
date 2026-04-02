import { Link, useLocation } from "react-router-dom";
import { useStore } from "../store/useStore";

export default function Sidebar() {
  const location = useLocation();
  const { theme } = useStore();

  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Transactions", path: "/transactions" },
    { name: "Analytics", path: "/analytics" },
  ];

  return (
    <div
      className={`w-64 min-h-screen p-6 flex flex-col justify-between ${
        theme === "dark"
          ? "bg-slate-900 text-white"
          : "bg-gray-200 text-black"
      }`}
    >
      
      <div>
        <h1 className="text-2xl font-bold mb-8 text-cyan-400">
           Finance
        </h1>

        <nav className="space-y-3">
          {menu.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`block px-4 py-2 rounded-lg ${
                location.pathname === item.path
                  ? theme === "dark"
                    ? "bg-slate-700"
                    : "bg-gray-300"
                  : theme === "dark"
                    ? "hover:bg-slate-800"
                    : "hover:bg-gray-300"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      
      <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
        <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
          S
        </div>

        <div className="text-sm">
          <p className="font-medium">Sathwik</p>
          <p className="text-gray-400 text-xs">Frontend Dev</p>
        </div>
      </div>
    </div>
  );
}