import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { useApp } from "../../context/AppContext";
import { formatCurrency } from "../../utils/helpers";

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value, color } = payload[0].payload;
  return (
    <div style={{
      background: "var(--bg-card)", border: "1px solid var(--border-strong)",
      borderRadius: 10, padding: "10px 14px", boxShadow: "var(--shadow-card)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{name}</span>
      </div>
      <span style={{ fontSize: 15, fontWeight: 700, color }}>{formatCurrency(value)}</span>
    </div>
  );
};

const CustomLegend = ({ payload }) => (
  <div style={{
    display: "flex", flexDirection: "column", gap: 8,
    paddingLeft: 8, paddingTop: 8,
  }}>
    {payload?.map((entry) => (
      <div key={entry.value} style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{
          width: 10, height: 10, borderRadius: "50%",
          background: entry.color, flexShrink: 0,
        }} />
        <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{entry.value}</span>
      </div>
    ))}
  </div>
);

export default function SpendingChart() {
  const { spendingByCategory, totalExpenses } = useApp();

  if (!spendingByCategory.length) {
    return (
      <div className="glass-card fade-in stagger-2" style={{ padding: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", marginBottom: 20 }}>
          Spending Breakdown
        </h3>
        <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-muted)" }}>
          No expenses recorded yet
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card fade-in stagger-2" style={{ padding: 24, height: "100%" }}>
      <h3 style={{
        fontSize: 16, fontWeight: 700,
        color: "var(--text-primary)", marginBottom: 4,
      }}>
        Spending Breakdown
      </h3>
      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>By category (expenses only)</span>

      <div style={{ position: "relative", marginTop: 16 }}>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={spendingByCategory}
              cx="50%" cy="50%"
              innerRadius={70} outerRadius={110}
              dataKey="value"
              strokeWidth={2}
              stroke="var(--bg-card)"
            >
              {spendingByCategory.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} layout="vertical" align="right" verticalAlign="middle" />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div style={{
          position: "absolute", top: "50%", left: "38%",
          transform: "translate(-50%, -50%)",
          textAlign: "center", pointerEvents: "none",
        }}>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>Total Spent</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "var(--accent-red)" }}>
            {formatCurrency(totalExpenses)}
          </div>
        </div>
      </div>
    </div>
  );
}
