import { useApp } from "../../context/AppContext";
import { formatCurrency, getCategoryColor } from "../../utils/helpers";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export const InsightCard = ({ emoji, title, value, subtitle, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay, ease: "backOut" }}
    whileHover={{ borderColor: color, y: -3, boxShadow: `0 4px 12px ${color}15` }}
    style={{
      background: "var(--bg-primary)",
      border: "1px solid var(--border)",
      borderRadius: 12, padding: 16,
      cursor: "default",
    }}
  >
    <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
      <div style={{
        fontSize: 24, lineHeight: 1,
        minWidth: 36, textAlign: "center",
      }}>
        {emoji}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 2 }}>{title}</div>
        <div style={{ fontSize: 16, fontWeight: 700, color, marginBottom: 2 }}>{value}</div>
        <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>{subtitle}</div>
      </div>
    </div>
  </motion.div>
);

export default function InsightsSection() {
  const { filteredTransactions, totalIncome, totalExpenses, monthlyTrend } = useApp();

  /* ─── Compute insights based on current filters ─── */
  const expenses = filteredTransactions.filter((t) => t.type === "expense");

  // 1. Top category
  const catMap = {};
  expenses.forEach(({ category, amount }) => {
    catMap[category] = (catMap[category] || 0) + amount;
  });
  const sortedCats  = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const topCat      = sortedCats[0];
  const topCatColor = topCat ? getCategoryColor(topCat[0]) : "var(--accent-teal)";
  const totalPeriodExpense = expenses.reduce((s, t) => s + t.amount, 0);

  // 2. Zomato orders
  const zomatoOrders = expenses.filter((t) => t.description.toLowerCase().includes("zomato"));
  const zomatoTotal  = zomatoOrders.reduce((s, t) => s + t.amount, 0);

  // 3. Savings rate
  const savingsRate = totalIncome > 0
    ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100)
    : 0;

  // 4. Month-over-month comparison
  const months = monthlyTrend;
  let momInsight = null;
  if (months.length >= 2) {
    const last    = months[months.length - 1];
    const prev    = months[months.length - 2];
    const diff    = last.expenses - prev.expenses;
    const diffPct = prev.expenses > 0 ? Math.abs(Math.round((diff / prev.expenses) * 100)) : 0;
    momInsight = { diff, diffPct, lastMonth: last.month, prevMonth: prev.month };
  }

  return (
    <div className="glass-card fade-in stagger-3" style={{ padding: 24, height: "100%" }}>
      <div style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
          💡 Smart Insights
        </h3>
        <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Auto-generated from your data</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Insight 3 — Top Category */}
        {topCat && (
          <InsightCard
            emoji="🏆"
            title="Highest Spending Category"
            value={`${topCat[0]} — ${formatCurrency(topCat[1])}`}
            subtitle={`${Math.round((topCat[1] / totalPeriodExpense) * 100)}% of total expenses`}
            color={topCatColor}
            delay={0.4}
          />
        )}

        {/* Insight 2 — Zomato */}
        {zomatoOrders.length > 0 && (
          <InsightCard
            emoji="🍔"
            title="Food Delivery (Zomato)"
            value={`${zomatoOrders.length} orders — ${formatCurrency(zomatoTotal)}`}
            subtitle="Your most frequent food app"
            color="var(--accent-amber)"
            delay={0.5}
          />
        )}

        {/* Insight 3 — Savings Rate */}
        <InsightCard
          emoji={savingsRate >= 20 ? "🎉" : savingsRate > 0 ? "😐" : "⚠️"}
          title="Savings Rate"
          value={`${savingsRate}% of income saved`}
          subtitle={
            savingsRate >= 20
              ? "Great job! You're saving well 🌟"
              : savingsRate > 0
              ? "Try saving at least 20% of income"
              : "Expenses exceed income! Review spending"
          }
          color={savingsRate >= 20 ? "var(--accent-green)" : savingsRate > 0 ? "var(--accent-amber)" : "var(--accent-red)"}
          delay={0.3}
        />

        {/* Insight 4 — Month-over-Month */}
        {momInsight && (
          <InsightCard
            emoji={momInsight.diff > 0 ? "📈" : "📉"}
            title="Month-over-Month Spending"
            value={
              momInsight.diff > 0
                ? `+${momInsight.diffPct}% vs ${momInsight.prevMonth}`
                : `-${momInsight.diffPct}% vs ${momInsight.prevMonth}`
            }
            subtitle={
              momInsight.diff > 0
                ? `Spent more in ${momInsight.lastMonth} — worth reviewing!`
                : `Great! Spent less in ${momInsight.lastMonth} 👍`
            }
            color={momInsight.diff > 0 ? "var(--accent-red)" : "var(--accent-green)"}
            delay={0.6}
          />
        )}
      </div>
    </div>
  );
}
