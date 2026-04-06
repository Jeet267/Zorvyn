import { useApp } from "../../context/AppContext";
import { formatCurrency } from "../../utils/helpers";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function SavingsGoal() {
  const { filteredTransactions } = useApp();

  const periodIncome = filteredTransactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const periodExpenses = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const saved = periodIncome - periodExpenses;
  // Let's assume a generic goal is 20% of income or a fixed amount.
  // For a standout dashboard, let's make the goal 30% of income dynamically!
  const goal = Math.floor(periodIncome * 0.3); 
  const progress = goal > 0 ? Math.min(Math.max((saved / goal) * 100, 0), 100) : 0;
  
  // If they have no income this period, don't show the goal tracker
  if (periodIncome === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, type: "spring" }}
      className="glass-card fade-in"
      style={{
        padding: "20px 24px",
        marginBottom: 32,
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 12 }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
            🎯 Monthly Savings Goal
          </h3>
          <p style={{ fontSize: 13, color: "var(--text-muted)", margin: 0 }}>
            Target: 30% of Income ({formatCurrency(goal)})
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: progress >= 100 ? "var(--accent-green)" : "var(--accent-teal)" }}>
            {formatCurrency(Math.max(saved, 0))}
          </div>
          <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>
            {progress >= 100 ? "Goal Achieved! 🎉" : "Currently Saved"}
          </div>
        </div>
      </div>

      {/* Progress Bar Track */}
      <div style={{
        height: 12, width: "100%", background: "var(--bg-card)",
        borderRadius: 999, overflow: "hidden", border: "1px solid var(--border)",
        position: "relative"
      }}>
        {/* Progress Bar Fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{
            height: "100%",
            background: progress >= 100 
              ? "linear-gradient(90deg, #34d399, #4ade80)" 
              : "linear-gradient(90deg, #2dd4bf, #67e8f9)",
            borderRadius: 999,
          }}
        />
      </div>
    </motion.div>
  );
}
