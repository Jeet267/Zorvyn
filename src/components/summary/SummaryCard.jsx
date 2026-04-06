import { formatCurrency } from "../../utils/helpers";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function SummaryCard({ title, amount, icon, color, glowColor, trend, delay = "0s" }) {
  const isNegative = amount < 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: parseFloat(delay) || 0, ease: "backOut" }}
      whileHover={{ y: -4, boxShadow: `0 8px 30px ${glowColor.replace("0.3", "0.2")}` }}
      className="glass-card"
      style={{
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow blob */}
      <div style={{
        position: "absolute", top: -20, right: -20,
        width: 100, height: 100, borderRadius: "50%",
        background: glowColor,
        filter: "blur(40px)",
        opacity: 0.3,
        pointerEvents: "none",
      }} />

      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", letterSpacing: "0.3px" }}>
          {title}
        </span>
        <div style={{
          width: 40, height: 40, borderRadius: 10,
          background: glowColor.replace("0.3", "0.15"),
          display: "flex", alignItems: "center", justifyContent: "center",
          color: color,
        }}>
          {icon}
        </div>
      </div>

      {/* Amount */}
      <div style={{
        fontSize: "clamp(20px, 3vw, 28px)",
        fontWeight: 800,
        color: isNegative ? "var(--accent-red)" : color,
        letterSpacing: "-0.5px",
        lineHeight: 1,
        marginBottom: 8,
      }}>
        {formatCurrency(Math.abs(amount))}
        {isNegative && <span style={{ fontSize: 14, marginLeft: 4, color: "var(--accent-red)" }}>↓</span>}
      </div>

      {/* Trend label */}
      {trend && (
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
          {trend}
        </div>
      )}

      {/* Bottom bar accent */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: 3,
        background: `linear-gradient(90deg, ${color}, transparent)`,
        borderRadius: "0 0 16px 16px",
      }} />
    </motion.div>
  );
}
