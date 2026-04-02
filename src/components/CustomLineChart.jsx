import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useStore } from "../../store/useStore";

export default function CustomLineChart() {
  const { transactions, theme } = useStore();

  const data = transactions.map((t) => ({
    date: t.date,
    amount: t.amount,
  }));

  return (
    <div
      className={`p-4 rounded-2xl ${
        theme === "dark"
          ? "bg-transparent text-white"
          : "bg-white text-black border border-gray-200"
      }`}
    >
      <h2 className="text-lg font-semibold mb-2 text-cyan-400">
        Transaction Trend
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis
            dataKey="date"
            stroke={theme === "dark" ? "#ccc" : "#333"}
          />
          <YAxis stroke={theme === "dark" ? "#ccc" : "#333"} />

          <Tooltip
            contentStyle={{
              backgroundColor: theme === "dark" ? "#1e293b" : "#ffffff",
              border: "none",
              borderRadius: "8px",
              color: theme === "dark" ? "#fff" : "#000",
            }}
          />

          <Line
            type="monotone"
            dataKey="amount"
            stroke="#22d3ee"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}