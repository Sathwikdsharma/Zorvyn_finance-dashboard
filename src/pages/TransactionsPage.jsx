import { useStore } from "../store/useStore";
import Navbar from "../components/Navbar";
import TransactionTable from "../components/TransactionTable";
import RoleSwitcher from "../components/RoleSwitcher";

export default function TransactionsPage() {
  const { theme, role, setRole } = useStore();

  const cardStyle =
    theme === "dark"
      ? "bg-white/5 border border-white/10 text-white"
      : "bg-white border border-gray-200 text-black";

  return (
    <div className="w-full p-6 space-y-6">
      <Navbar />

      <h1 className="text-2xl font-bold">
        Transactions
      </h1>

      <RoleSwitcher role={role} setRole={setRole} />

      <div className={`p-4 rounded-2xl ${cardStyle}`}>
        <TransactionTable />
      </div>
    </div>
  );
}