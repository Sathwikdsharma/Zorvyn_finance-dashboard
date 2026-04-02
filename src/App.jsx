import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useStore } from "./store/useStore";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import TransactionsPage from "./pages/TransactionsPage";
import AnalyticsPage from "./pages/AnalyticsPage";

function App() {
  const { theme } = useStore();

  return (
    <BrowserRouter>
      <div
        className={`flex h-screen ${
          theme === "dark"
            ? "bg-[#020617] text-white"
            : "bg-gray-100 text-black"
        }`}
      >
        <Sidebar />

        <div className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<TransactionsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;