import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import { useApp } from "../../context/AppContext";
import { formatCurrency } from "../../utils/helpers";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--bg-card)", border: "1px solid var(--border-strong)",
      borderRadius: 10, padding: "10px 14px", boxShadow: "var(--shadow-card)",
    }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", marginBottom: 8 }}>
        {label}
      </div>
      {payload.map((entry) => (
        <div key={entry.name} style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 4 }}>
          <span style={{ fontSize: 13, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: entry.color }} />
            {entry.name}
          </span>
          <span style={{ fontSize: 14, fontWeight: 700, color: entry.color }}>
            {formatCurrency(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function TrendChart() {
  const { monthlyTrend } = useApp();

  if (!monthlyTrend.length) {
    return (
      <div className="glass-card fade-in stagger-2" style={{ padding: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", marginBottom: 20 }}>
          Income vs Expenses
        </h3>
        <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-muted)" }}>
          No data recorded yet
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
        Income & Expenses Trend
      </h3>
      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Monthly overview</span>

      <div style={{ marginTop: 24, height: 250 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyTrend} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-green)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--accent-green)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-red)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--accent-red)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-strong)" />
            <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value/1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" name="Income" dataKey="income" stroke="var(--accent-green)" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
            <Area type="monotone" name="Expenses" dataKey="expenses" stroke="var(--accent-red)" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
