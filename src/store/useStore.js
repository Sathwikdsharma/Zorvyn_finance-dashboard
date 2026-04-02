import { create } from "zustand";

export const useStore = create((set) => ({
  transactions: [
    { id: 1, date: "2026-03-01", category: "Salary", amount: 5000, type: "income" },
    { id: 2, date: "2026-03-02", category: "Food", amount: 200, type: "expense" },
    { id: 3, date: "2026-03-03", category: "Shopping", amount: 1000, type: "expense" },
  ],

  role: "Viewer",
  setRole: (role) => set({ role }),

  theme: "dark",
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "dark" ? "light" : "dark",
    })),

  
  search: "",
  setSearch: (search) => set({ search }),

  category: "All",
  setCategory: (category) => set({ category }),
}));