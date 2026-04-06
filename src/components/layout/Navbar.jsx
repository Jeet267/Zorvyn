import { useApp } from "../../context/AppContext";

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
);

export default function Navbar() {
  const { user, theme, toggleTheme, toggleRole, filterDate, setFilterDate } = useApp();

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      background: theme === "dark"
        ? "rgba(10, 14, 26, 0.85)"
        : "rgba(240, 244, 248, 0.85)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid var(--border)",
      padding: "0 24px",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        display: "flex", alignItems: "center",
        justifyContent: "space-between", flexWrap: "wrap",
        minHeight: 64, padding: "12px 0", gap: 16
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
          {/* ── Logo ── */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: "linear-gradient(135deg, #2dd4bf, #67e8f9)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 16px rgba(45,212,191,0.4)",
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a0e1a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <span style={{
            fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px",
            background: "linear-gradient(135deg, #2dd4bf, #67e8f9)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            Zoorvyn
          </span>
        </div>

        {/* ── Navigation Links ── */}
        <div style={{ display: "flex", gap: 20, fontSize: 14, fontWeight: 600 }}>
          <a href="#summary" style={{ color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "var(--text-primary)"} onMouseLeave={e => e.target.style.color = "var(--text-secondary)"}>Overview</a>
          <a href="#charts" style={{ color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "var(--text-primary)"} onMouseLeave={e => e.target.style.color = "var(--text-secondary)"}>Analytics</a>
          <a href="#transactions" style={{ color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "var(--text-primary)"} onMouseLeave={e => e.target.style.color = "var(--text-secondary)"}>Transactions</a>
        </div>
        </div>

        {/* ── Right Controls ── */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Global Date Filter */}
          <select
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="input-field"
            style={{ 
              width: "auto", minWidth: 120, height: 38,
              padding: "0 12px", borderRadius: 10,
              background: "var(--bg-card)", border: "1px solid var(--border)",
              color: "var(--text-primary)", fontSize: 13, fontWeight: 600
            }}
          >
            <option value="All">All Time</option>
            <option value="this-month">This Month</option>
            <option value="last-month">Last Month</option>
          </select>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            title="Toggle theme"
            style={{
              width: 38, height: 38, borderRadius: 10, border: "1px solid var(--border)",
              background: "var(--bg-card)", color: "var(--text-secondary)",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent-teal)";
              e.currentTarget.style.color = "var(--accent-teal)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--text-secondary)";
            }}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Role Toggle */}
          <button
            onClick={toggleRole}
            title={`Switch to ${user.role === "admin" ? "viewer" : "admin"}`}
            style={{
              padding: "6px 14px", borderRadius: 8, border: "1px solid var(--border)",
              background: user.role === "admin"
                ? "linear-gradient(135deg, rgba(45,212,191,0.15), rgba(103,232,249,0.15))"
                : "var(--bg-card)",
              color: user.role === "admin" ? "var(--accent-teal)" : "var(--text-secondary)",
              cursor: "pointer", fontSize: 12, fontWeight: 700,
              letterSpacing: "0.5px", textTransform: "uppercase",
              transition: "all 0.2s ease", fontFamily: "Inter, sans-serif",
            }}
          >
            {user.role === "admin" ? "👑 Admin" : "👁️ Viewer"}
          </button>

          {/* Avatar */}
          <div style={{
            width: 38, height: 38, borderRadius: "50%",
            background: "linear-gradient(135deg, #a78bfa, #f472b6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 800, fontSize: 15, color: "#fff",
            boxShadow: "0 0 12px rgba(167,139,250,0.4)", cursor: "default",
          }}>
            {user.avatar}
          </div>
        </div>
      </div>
    </nav>
  );
}
