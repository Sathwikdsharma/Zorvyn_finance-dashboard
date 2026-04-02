import { useStore } from "../store/useStore";
import Navbar from "../components/Navbar";
import CustomLineChart from "../components/Charts/LineChart";
import CustomPieChart from "../components/Charts/PieChart";
import Insights from "../components/Insights";

export default function AnalyticsPage() {
  const { theme } = useStore();

  const cardStyle =
    theme === "dark"
      ? "bg-white/5 border border-white/10 text-white"
      : "bg-white border border-gray-200 text-black";

  return (
    <div className="w-full p-6 space-y-6">
      <Navbar />

      <h1 className="text-2xl font-bold">
        Analytics Overview
      </h1>

      <div className="grid md:grid-cols-2 gap-4">
        <div className={`p-4 rounded-2xl ${cardStyle}`}>
          <CustomLineChart />
        </div>

        <div className={`p-4 rounded-2xl ${cardStyle}`}>
          <CustomPieChart />
        </div>
      </div>

      <div className={`p-4 rounded-2xl ${cardStyle}`}>
        <Insights />
      </div>
    </div>
  );
}