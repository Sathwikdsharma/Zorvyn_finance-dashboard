import CustomLineChart from "../components/Charts/LineChart";
import CustomPieChart from "../components/Charts/PieChart";
import Insights from "../components/Insights";
import { useStore } from "../store/useStore";
import TransactionTable from "../components/TransactionTable";
import RoleSwitcher from "../components/RoleSwitcher";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const { transactions, role, setRole, theme } = useStore();

  const cardStyle =
    theme === "dark"
      ? "bg-white/5 border border-white/10 text-white"
      : "bg-white border border-gray-200 text-black";

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expenses;

  return (
    <motion.div className="w-full p-6 space-y-6">
      <Navbar />
      <h1 className="text-2xl font-bold">
        Dashboard
      </h1>

      
      <div className="grid md:grid-cols-3 gap-4">
        <div className={`p-4 rounded-2xl ${cardStyle}`}>
          <h2>Total Balance</h2>
          <p className="text-xl font-bold">₹{balance}</p>
        </div>

        <div className={`p-4 rounded-2xl ${cardStyle}`}>
          <h2>Income</h2>
          <p className="text-green-400">₹{income}</p>
        </div>

        <div className={`p-4 rounded-2xl ${cardStyle}`}>
          <h2>Expenses</h2>
          <p className="text-red-400">₹{expenses}</p>
        </div>
      </div>

      
      <RoleSwitcher role={role} setRole={setRole} />

      
      <TransactionTable />

      
      <h1 className="text-2xl font-bold">
        Analytics Overview
      </h1>
      <div className="grid md:grid-cols-2 gap-4">
        <CustomLineChart />
        <CustomPieChart />
      </div>

      <Insights />
    </motion.div>
  );
}