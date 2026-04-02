import { useStore } from "../store/useStore";

export default function Insights() {
  const { transactions, theme } = useStore();

  if (!transactions.length) {
    return <div className="text-center">No insights available</div>;
  }

  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  const highestCategory =
    Object.keys(categoryMap).length > 0
      ? Object.keys(categoryMap).reduce((a, b) =>
          categoryMap[a] > categoryMap[b] ? a : b
        )
      : "N/A";

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

  const expensePercent =
    totalIncome > 0
      ? Math.round((totalExpense / totalIncome) * 100)
      : 0;

  const currentMonth = new Date().getMonth();

  const currentMonthTotal = transactions
    .filter((t) => new Date(t.date).getMonth() === currentMonth)
    .reduce((sum, t) => sum + t.amount, 0);

  const prevMonthTotal = transactions
    .filter((t) => new Date(t.date).getMonth() === currentMonth - 1)
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div
      className={`p-4 rounded-2xl shadow ${
        theme === "dark"
          ? "bg-slate-800 text-white border border-white/10"
          : "bg-white text-black border border-gray-200"
      }`}
    >
      <h1 className="text-2xl font-bold">
        Insights
      </h1>

      <ul className="space-y-2">
        <li>
          Highest spending:{" "}
          <span className="text-red-400">{highestCategory}</span>
        </li>

        <li>Expenses are {expensePercent}% of income</li>

        <li>Consider reducing expenses in top category</li>

        <li>
          Monthly change:{" "}
          {prevMonthTotal === 0
            ? "No previous data"
            : currentMonthTotal > prevMonthTotal
            ? "Increased spending "
            : "Reduced spending "}
        </li>
      </ul>
    </div>
  );
}