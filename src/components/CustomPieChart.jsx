import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useStore } from "../../store/useStore";

export default function CustomPieChart() {
  const { transactions, theme } = useStore();

  const data = transactions
    .filter((t) => t.type === "expense")
    .map((t) => ({
      name: t.category,
      value: t.amount,
    }));

  const COLORS = ["#38bdf8", "#ef4444", "#22c55e", "#facc15"];

  if (!data || data.length === 0) {
    return <div className="text-center">No data to display </div>;
  }

  return (
    <div
      className={`p-4 rounded-2xl ${
        theme === "dark"
          ? "bg-transparent text-white"
          : "bg-white text-black border border-gray-200"
      }`}
    >
      <h2 className="text-cyan-400 mb-2 font-semibold">
        Spending Breakdown
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={80}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}