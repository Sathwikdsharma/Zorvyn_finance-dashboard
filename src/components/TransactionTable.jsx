import { useState } from "react";
import { useStore } from "../store/useStore";

export default function TransactionTable() {
  const { transactions, role, theme } = useStore();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredData = transactions
    .filter((t) =>
      t.category.toLowerCase().includes(search.toLowerCase())
    )
    .filter((t) => (filter === "all" ? true : t.type === filter));

  
  if (transactions.length === 0) {
    return (
      <div className="text-center text-gray-400 mt-10">
        No transactions yet 
      </div>
    );
  }

  return (
    <div
      className={`p-4 rounded-2xl ${
        theme === "dark"
          ? "bg-white/5 text-white"
          : "bg-white text-black border border-gray-200"
      }`}
    >
      <h1 className="text-2xl font-bold">
        Transactions
      </h1>
      
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <input
          type="text"
          placeholder="Search category..."
          className={`p-2 rounded ${
            theme === "dark"
              ? "bg-slate-700 text-white"
              : "bg-gray-100 text-black"
          }`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className={`p-2 rounded ${
            theme === "dark"
              ? "bg-slate-700 text-white"
              : "bg-gray-100 text-black"
          }`}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      
      {role === "Admin" && (
        <button className="mb-3 bg-green-500 px-3 py-1 rounded text-white">
          + Add Transaction
        </button>
      )}

      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-gray-400 text-sm uppercase tracking-wide">
              <th className="text-left px-4 py-2">DATE</th>
              <th className="text-left px-4 py-2">CATEGORY</th>
              <th className="text-left px-4 py-2">AMOUNT</th>
              <th className="text-left px-4 py-2">TYPE</th>
              {role === "Admin" && <th className="px-4 py-2">ACTIONS</th>}
            </tr>
          </thead>

          <tbody>
            {filteredData.map((t, index) => (
              <tr
                key={index}
                className={`border-t ${
                  theme === "dark"
                    ? "border-slate-700 hover:bg-slate-700"
                    : "border-gray-200 hover:bg-gray-100"
                } transition`}
              >
                <td className="px-4 py-2">{t.date}</td>
                <td className="px-4 py-2">{t.category}</td>
                <td className="px-4 py-2">₹{t.amount}</td>
                <td className="px-4 py-2">{t.type}</td>

                {role === "Admin" && (
                  <td className="px-4 py-2">
                    <button className="text-cyan-400 hover:underline">
                      Edit
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
      {filteredData.length === 0 && (
        <p className="text-center text-gray-400 py-4">
          No transactions found 
        </p>
      )}
    </div>
  );
}