import { useApp } from "../../context/AppContext";

const CATEGORIES = ["All", "Food", "Shopping", "Transport", "Entertainment", "Income"];
const TYPES      = ["All", "income", "expense"];

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

export default function TransactionFilter() {
  const {
    filterCategory, setFilterCategory,
    filterType,     setFilterType,
    filterDate,     setFilterDate,
    searchQuery,    setSearchQuery,
    filteredTransactions,
  } = useApp();

  const clearAll = () => {
    setFilterCategory("All");
    setFilterType("All");
    setSearchQuery("");
  };

  const isFiltered =
    filterCategory !== "All" || filterType !== "All" ||
    searchQuery.trim() !== "";

  return (
    <div style={{ marginBottom: 16 }}>
      {/* Search Bar */}
      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        background: "var(--bg-card)", border: "1px solid var(--border)",
        borderRadius: 10, padding: "0 14px", marginBottom: 12,
        transition: "border-color 0.2s ease",
      }}
        onFocusCapture={(e) => (e.currentTarget.style.borderColor = "var(--accent-teal)")}
        onBlurCapture={(e)  => (e.currentTarget.style.borderColor = "var(--border)")}
      >
        <span style={{ color: "var(--text-muted)" }}><SearchIcon /></span>
        <input
          type="text"
          placeholder="Search transactions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            flex: 1, background: "none", border: "none", outline: "none",
            color: "var(--text-primary)", fontSize: 14,
            fontFamily: "Inter, sans-serif", padding: "11px 0",
          }}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: "var(--text-muted)", fontSize: 18, lineHeight: 1, padding: 0,
            }}
          >×</button>
        )}
      </div>

      {/* Filter Row */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center",
      }}>
        {/* Category filter */}
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="input-field"
          style={{ width: "auto", minWidth: 140 }}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>
          ))}
        </select>

        {/* Type filter */}
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="input-field"
          style={{ width: "auto", minWidth: 120 }}
        >
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t === "All" ? "All Types" : t.charAt(0).toUpperCase() + t.slice(1)}
            </option>
          ))}
        </select>

        {/* Clear filters */}
        {isFiltered && (
          <button
            onClick={clearAll}
            style={{
              padding: "10px 14px", border: "1px solid var(--accent-red)",
              borderRadius: 10, background: "rgba(248,113,113,0.1)",
              color: "var(--accent-red)", cursor: "pointer",
              fontSize: 12, fontWeight: 600, fontFamily: "Inter, sans-serif",
              transition: "all 0.2s ease",
            }}
          >
            Clear Filters
          </button>
        )}

        {/* Results count */}
        <span style={{
          marginLeft: "auto", fontSize: 12, color: "var(--text-muted)",
          whiteSpace: "nowrap",
        }}>
          {filteredTransactions.length} result{filteredTransactions.length !== 1 ? "s" : ""}
        </span>
      </div>
    </div>
  );
}
