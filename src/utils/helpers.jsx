/* ─────────────────────────────────────────────
   helpers.jsx  —  Zoorvyn Utility Functions
───────────────────────────────────────────── */

/** Format numbers as Indian Rupees */
export const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

/** "2026-03-15" → "15 Mar 2026" */
export const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

/** Short month label for charts: "2026-03-15" → "Mar" */
export const getMonthLabel = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { month: "short" });
};

/** SVG icon per category */
export const getCategoryIcon = (category) => {
  const icons = {
    Food: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    Shopping: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
    Transport: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    Entertainment: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
    Income: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  };
  return icons[category] || icons["Income"];
};

/** Hex color per category */
export const getCategoryColor = (category) => {
  const colors = {
    Food:          "#f97316",
    Shopping:      "#a78bfa",
    Transport:     "#60a5fa",
    Entertainment: "#34d399",
    Income:        "#4ade80",
  };
  return colors[category] || "#64748b";
};

/** Aggregate transactions → monthly trend data for LineChart */
export const getMonthlyTrend = (transactions) => {
  const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const map = {};

  transactions.forEach(({ date, amount, type }) => {
    const month = getMonthLabel(date);
    if (!map[month]) map[month] = { month, income: 0, expenses: 0 };
    if (type === "income")  map[month].income   += amount;
    if (type === "expense") map[month].expenses += amount;
  });

  return Object.values(map)
    .sort((a, b) => monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month))
    .map((m) => ({ ...m, balance: m.income - m.expenses }));
};

/** Spending by category (for donut chart) */
export const getSpendingByCategory = (transactions) => {
  const map = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach(({ category, amount }) => {
      map[category] = (map[category] || 0) + amount;
    });
  return Object.entries(map).map(([name, value]) => ({
    name,
    value,
    color: getCategoryColor(name),
  }));
};

/** Export transactions array as CSV download */
export const exportToCSV = (transactions) => {
  const header = ["Date", "Description", "Category", "Type", "Amount (₹)"];
  const rows = transactions.map((t) => [
    formatDate(t.date),
    `"${t.description}"`,
    t.category,
    t.type,
    t.amount,
  ]);
  const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = "zoorvyn_transactions.csv";
  a.click();
  URL.revokeObjectURL(url);
};
