import { createContext, useContext, useState, useMemo, useCallback, useEffect } from "react";
import { mockTransactions, currentUser } from "../data/mockData";
import { getSpendingByCategory, getMonthlyTrend } from "../utils/helpers";

/* ─── Context ─── */
const AppContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
};

/* ─── Provider ─── */
export const AppProvider = ({ children }) => {
  /* ── Core State ── */
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("zoorvyn_transactions_v3");
    return saved ? JSON.parse(saved) : mockTransactions;
  });
  
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("zoorvyn_user_v3");
    return saved ? JSON.parse(saved) : currentUser;
  });
  
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("zoorvyn_theme_v3");
    return saved ? saved : "dark";
  });

  /* ── Persistence Effect ── */
  useEffect(() => {
    localStorage.setItem("zoorvyn_transactions_v3", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("zoorvyn_user_v3", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("zoorvyn_theme_v3", theme);
    if (theme === "light") {
      document.body.classList.add("light-mode");
    } else {
      document.body.classList.remove("light-mode");
    }
  }, [theme]);

  /* ── Filter / Search / Sort State ── */
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterType,     setFilterType]     = useState("All");
  const [filterDate,     setFilterDate]     = useState("All");
  const [searchQuery,    setSearchQuery]    = useState("");
  const [sortBy,         setSortBy]         = useState("date-desc");

  /* ─────────────────────────────────────
     Derived / Computed Values (useMemo)
  ───────────────────────────────────── */
  const totalIncome = useMemo(
    () => transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0),
    [transactions]
  );

  const totalExpenses = useMemo(
    () => transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0),
    [transactions]
  );

  const balance = useMemo(() => totalIncome - totalExpenses, [totalIncome, totalExpenses]);

  const filteredTransactions = useMemo(() => {
    let list = [...transactions];

    // Filter by category
    if (filterCategory !== "All") list = list.filter((t) => t.category === filterCategory);
    // Filter by type
    if (filterType !== "All")     list = list.filter((t) => t.type === filterType);
    
    // Filter by date
    if (filterDate !== "All") {
      const today = new Date();
      let targetMonthOffset = 0;
      
      if (filterDate === "last-month") {
        targetMonthOffset = -1;
      } else if (filterDate === "previous-month") {
        targetMonthOffset = -2;
      }
      
      const targetDate = new Date(today.getFullYear(), today.getMonth() + targetMonthOffset, 1);
      const targetY = targetDate.getFullYear();
      const targetM = targetDate.getMonth();

      list = list.filter((t) => {
        const d = new Date(t.date);
        return d.getFullYear() === targetY && d.getMonth() === targetM;
      });
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }
    // Sort
    switch (sortBy) {
      case "date-desc":   list.sort((a, b) => new Date(b.date) - new Date(a.date)); break;
      case "date-asc":    list.sort((a, b) => new Date(a.date) - new Date(b.date)); break;
      case "amount-desc": list.sort((a, b) => b.amount - a.amount); break;
      case "amount-asc":  list.sort((a, b) => a.amount - b.amount); break;
      default: break;
    }
    return list;
  }, [transactions, filterCategory, filterType, filterDate, searchQuery, sortBy]);

  const spendingByCategory = useMemo(() => getSpendingByCategory(transactions), [transactions]);
  const monthlyTrend       = useMemo(() => getMonthlyTrend(transactions),       [transactions]);

  /* ────────────────────────────
     Actions / Handlers
  ─────────────────────────── */
  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const toggleRole = useCallback(() => {
    setUser((prev) => ({
      ...prev,
      role: prev.role === "admin" ? "viewer" : "admin",
    }));
  }, []);

  const addTransaction = useCallback((tx) => {
    setTransactions((prev) => [
      { ...tx, id: Date.now() },
      ...prev,
    ]);
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /* ─── Context Value ─── */
  const value = {
    // State
    transactions,
    user,
    theme,
    filterCategory, setFilterCategory,
    filterType,     setFilterType,
    filterDate,     setFilterDate,
    searchQuery,    setSearchQuery,
    sortBy,         setSortBy,
    // Derived
    totalIncome,
    totalExpenses,
    balance,
    filteredTransactions,
    spendingByCategory,
    monthlyTrend,
    // Actions
    toggleTheme,
    toggleRole,
    addTransaction,
    deleteTransaction,
  };

  return (
    <AppContext.Provider value={value}>
      <div className={theme === "light" ? "light-mode" : ""} style={{ minHeight: "100vh" }}>
        {children}
      </div>
    </AppContext.Provider>
  );
};
