import { useApp } from "../../context/AppContext";
import { formatCurrency, formatDate, getCategoryIcon, getCategoryColor, exportToCSV } from "../../utils/helpers";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

const ExportIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6"/><path d="M14 11v6"/>
  </svg>
);

export default function TransactionList() {
  const { filteredTransactions, user, deleteTransaction } = useApp();

  return (
    <div className="glass-card fade-in stagger-5" style={{ overflow: "hidden" }}>
      {/* Header */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 24px 16px",
        borderBottom: "1px solid var(--border)",
      }}>
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)" }}>
            Transactions
          </h3>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
            {filteredTransactions.length} record{filteredTransactions.length !== 1 ? "s" : ""}
          </span>
        </div>
        <button
          onClick={() => exportToCSV(filteredTransactions)}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "8px 14px", borderRadius: 8,
            border: "1px solid var(--border)",
            background: "var(--bg-card)", color: "var(--accent-teal)",
            cursor: "pointer", fontSize: 12, fontWeight: 600,
            fontFamily: "Inter, sans-serif", transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--accent-teal)";
            e.currentTarget.style.background  = "rgba(45,212,191,0.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.background  = "var(--bg-card)";
          }}
        >
          <ExportIcon /> Export CSV
        </button>
      </div>

      {/* Empty State */}
      {filteredTransactions.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 24px" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
          <p style={{ color: "var(--text-secondary)", fontSize: 15, fontWeight: 500 }}>
            No transactions found
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>
            Try adjusting your filters or search query
          </p>
        </div>
      ) : (
        /* Transaction Rows */
        <motion.div layout>
          <AnimatePresence>
            {filteredTransactions.map((tx, idx) => {
            const isIncome = tx.type === "income";
            const color    = getCategoryColor(tx.category);

            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ duration: 0.3 }}
                key={tx.id}
                style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "14px 24px",
                  borderBottom: idx < filteredTransactions.length - 1
                    ? "1px solid var(--border)"
                    : "none",
                  transition: "background 0.15s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg-card-hover)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                {/* Category Icon */}
                <div style={{
                  width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                  background: `${color}20`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color,
                }}>
                  <div style={{ width: 18, height: 18 }}>
                    {getCategoryIcon(tx.category)}
                  </div>
                </div>

                {/* Description + Category */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: 14, fontWeight: 500,
                    color: "var(--text-primary)",
                    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  }}>
                    {tx.description}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 3 }}>
                    <span style={{
                      fontSize: 11, color,
                      background: `${color}15`,
                      padding: "2px 7px", borderRadius: 999,
                      fontWeight: 600,
                    }}>
                      {tx.category}
                    </span>
                    <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                      {formatDate(tx.date)}
                    </span>
                  </div>
                </div>

                {/* Amount */}
                <div style={{
                  fontSize: 15, fontWeight: 700, flexShrink: 0,
                  color: isIncome ? "var(--accent-green)" : "var(--accent-red)",
                }}>
                  {isIncome ? "+" : "−"}{formatCurrency(tx.amount)}
                </div>

                {/* Delete (Admin only) */}
                {user.role === "admin" && (
                  <button
                    onClick={() => deleteTransaction(tx.id)}
                    title="Delete transaction"
                    style={{
                      background: "none", border: "none",
                      color: "var(--text-muted)", cursor: "pointer",
                      padding: "4px", borderRadius: 6,
                      display: "flex", alignItems: "center",
                      transition: "color 0.15s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-red)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                  >
                    <TrashIcon />
                  </button>
                )}
              </motion.div>
            );
          })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
