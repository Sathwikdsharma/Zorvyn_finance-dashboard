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
  const { transactions } = useStore();

  const data = transactions.map((t) => ({
    date: t.date,
    amount: t.amount,
  }));

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-4 shadow-lg mt-6">
      <h2 className="text-lg font-semibold mb-2 text-cyan-400">Transaction Trend</h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="date" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="#38bdf8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}