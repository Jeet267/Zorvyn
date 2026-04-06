import { useApp } from "../../context/AppContext";
import SummaryCard from "./SummaryCard";

const BalanceIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
  </svg>
);
const IncomeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
  </svg>
);
const ExpenseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/>
  </svg>
);

export default function SummarySection() {
  const { filteredTransactions, filterDate } = useApp();

  const periodIncome = filteredTransactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);
    
  const periodExpenses = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const periodBalance = periodIncome - periodExpenses;

  const savingsRate = periodIncome > 0
    ? Math.round(((periodIncome - periodExpenses) / periodIncome) * 100)
    : 0;

  let periodLabel = "All time";
  if (filterDate === "this-month") periodLabel = "This month";
  else if (filterDate === "last-month") periodLabel = "Last month";
  else if (filterDate === "previous-month") periodLabel = "Previous month";

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
      gap: 20,
      marginBottom: 28,
    }}>
      <SummaryCard
        title="Total Balance"
        amount={periodBalance}
        icon={<BalanceIcon />}
        color="var(--accent-teal)"
        glowColor="rgba(45,212,191,0.3)"
        trend={`Savings Rate: ${savingsRate}%`}
        delay="0.1s"
      />
      <SummaryCard
        title="Total Income"
        amount={periodIncome}
        icon={<IncomeIcon />}
        color="var(--accent-green)"
        glowColor="rgba(74,222,128,0.3)"
        trend={periodLabel}
        delay="0.2s"
      />
      <SummaryCard
        title="Total Expenses"
        amount={periodExpenses}
        icon={<ExpenseIcon />}
        color="var(--accent-red)"
        glowColor="rgba(248,113,113,0.3)"
        trend={periodLabel}
        delay="0.3s"
      />
    </div>
  );
}
