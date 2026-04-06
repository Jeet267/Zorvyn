import { useState } from "react";
import { useApp } from "../../context/AppContext";
import confetti from "canvas-confetti";

const CATEGORIES = ["Food", "Shopping", "Transport", "Entertainment", "Income"];

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const ChevronIcon = ({ open }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s ease" }}>
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const EMPTY = { description: "", amount: "", date: "", category: "Food", type: "expense" };

export default function AddTransaction() {
  const { user, addTransaction } = useApp();
  const [open,   setOpen]   = useState(false);
  const [form,   setForm]   = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saved,  setSaved]  = useState(false);

  if (user.role !== "admin") return null;

  const validate = () => {
    const e = {};
    if (!form.description.trim())        e.description = "Description is required";
    if (!form.amount || form.amount <= 0) e.amount      = "Enter a valid positive amount";
    if (!form.date)                       e.date        = "Date is required";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    
    // Trigger confetti if adding an income!
    if (form.type === "income") {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#34d399', '#4ade80', '#2dd4bf', '#67e8f9']
      });
    }

    addTransaction({ ...form, amount: Number(form.amount) });
    setForm(EMPTY);
    setErrors({});
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    setOpen(false);
  };

  const field = (key, value) => {
    setForm((p) => ({ ...p, [key]: value }));
    if (errors[key]) setErrors((p) => { const n = { ...p }; delete n[key]; return n; });
  };

  return (
    <div className="glass-card fade-in stagger-4" style={{ marginBottom: 24, overflow: "hidden" }}>
      {/* Toggle Header */}
      <button
        onClick={() => setOpen((p) => !p)}
        style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "18px 24px", background: "none", border: "none", cursor: "pointer",
          color: "var(--text-primary)", fontFamily: "Inter, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: "linear-gradient(135deg, #2dd4bf, #67e8f9)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#0a0e1a",
          }}>
            <PlusIcon />
          </div>
          <span style={{ fontSize: 15, fontWeight: 700 }}>Add Transaction</span>
          <span style={{
            fontSize: 11, fontWeight: 600, letterSpacing: "0.5px",
            padding: "2px 8px", borderRadius: 999,
            background: "rgba(45,212,191,0.15)", color: "var(--accent-teal)",
          }}>ADMIN</span>
        </div>
        <ChevronIcon open={open} />
      </button>

      {/* Success Toast */}
      {saved && (
        <div style={{
          margin: "0 24px 16px",
          padding: "10px 14px", borderRadius: 10,
          background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.4)",
          color: "var(--accent-green)", fontSize: 13, fontWeight: 500,
        }}>
          ✅ Transaction added successfully!
        </div>
      )}

      {/* Form */}
      {open && (
        <form onSubmit={handleSubmit} style={{ padding: "0 24px 24px" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 14, marginBottom: 16,
          }}>
            {/* Description */}
            <div style={{ gridColumn: "1 / -1" }}>
              <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 6, fontWeight: 500 }}>
                Description *
              </label>
              <input
                className="input-field"
                type="text"
                placeholder="e.g. Zomato – Biryani"
                value={form.description}
                onChange={(e) => field("description", e.target.value)}
                style={{ borderColor: errors.description ? "var(--accent-red)" : undefined }}
              />
              {errors.description && (
                <span style={{ fontSize: 11, color: "var(--accent-red)", marginTop: 3, display: "block" }}>
                  {errors.description}
                </span>
              )}
            </div>

            {/* Amount */}
            <div>
              <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 6, fontWeight: 500 }}>
                Amount (₹) *
              </label>
              <input
                className="input-field"
                type="number" min="1" step="1"
                placeholder="e.g. 350"
                value={form.amount}
                onChange={(e) => field("amount", e.target.value)}
                style={{ borderColor: errors.amount ? "var(--accent-red)" : undefined }}
              />
              {errors.amount && (
                <span style={{ fontSize: 11, color: "var(--accent-red)", marginTop: 3, display: "block" }}>
                  {errors.amount}
                </span>
              )}
            </div>

            {/* Date */}
            <div>
              <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 6, fontWeight: 500 }}>
                Date *
              </label>
              <input
                className="input-field"
                type="date"
                value={form.date}
                max={new Date().toISOString().split("T")[0]}
                onChange={(e) => field("date", e.target.value)}
                style={{ borderColor: errors.date ? "var(--accent-red)" : undefined }}
              />
              {errors.date && (
                <span style={{ fontSize: 11, color: "var(--accent-red)", marginTop: 3, display: "block" }}>
                  {errors.date}
                </span>
              )}
            </div>

            {/* Category */}
            <div>
              <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 6, fontWeight: 500 }}>
                Category
              </label>
              <select
                className="input-field"
                value={form.category}
                onChange={(e) => field("category", e.target.value)}
              >
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Type */}
            <div>
              <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 6, fontWeight: 500 }}>
                Type
              </label>
              <div style={{ display: "flex", gap: 8 }}>
                {["expense", "income"].map((t) => (
                  <button
                    key={t} type="button"
                    onClick={() => field("type", t)}
                    style={{
                      flex: 1, padding: "10px 0", border: "1px solid",
                      borderRadius: 10, cursor: "pointer",
                      fontFamily: "Inter, sans-serif",
                      fontSize: 13, fontWeight: 600,
                      textTransform: "capitalize",
                      transition: "all 0.2s ease",
                      borderColor: form.type === t
                        ? t === "expense" ? "var(--accent-red)" : "var(--accent-green)"
                        : "var(--border)",
                      background: form.type === t
                        ? t === "expense" ? "rgba(248,113,113,0.15)" : "rgba(74,222,128,0.15)"
                        : "var(--bg-primary)",
                      color: form.type === t
                        ? t === "expense" ? "var(--accent-red)" : "var(--accent-green)"
                        : "var(--text-secondary)",
                    }}
                  >
                    {t === "expense" ? "− Expense" : "+ Income"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn-glow"
            style={{ padding: "12px 28px", fontSize: 14, width: "100%" }}
          >
            Save Transaction
          </button>
        </form>
      )}
    </div>
  );
}
