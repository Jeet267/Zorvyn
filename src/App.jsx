import { useApp } from "./context/AppContext";
import Navbar from "./components/layout/Navbar";
import SummarySection from "./components/summary/SummarySection";
import SavingsGoal from "./components/summary/SavingsGoal";
import SpendingChart from "./components/charts/SpendingChart";
import TrendChart from "./components/charts/TrendChart";
import InsightsSection from "./components/insights/InsightsSection";
import AddTransaction from "./components/transactions/AddTransaction";
import TransactionFilter from "./components/transactions/TransactionFilter";
import TransactionList from "./components/transactions/TransactionList";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./App.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { type: "spring", stiffness: 100 }
  }
};

function App() {
  const { user } = useApp();

  return (
    <div className="app-container">
      <Navbar />

      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          maxWidth: 1100, margin: "0 auto", padding: "32px 20px", display: "flex",
          flexDirection: "column", gap: 32,
        }}
      >
        {/* Welcome Section */}
        <motion.div variants={itemVariants} style={{ position: "relative" }}>
          {/* Animated Stars */}
          <motion.div
            initial={{ opacity: 0, scale: 0, rotate: -45 }}
            animate={{ opacity: [0, 1, 0.8, 1], scale: [0, 1.2, 1], rotate: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
            style={{ position: "absolute", top: -10, left: -20, fontSize: 20 }}
          >
            ✨
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.5, 1, 0.5], scale: [0, 0.8, 1.1] }}
            transition={{ duration: 2, delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
            style={{ position: "absolute", top: 15, left: 160, fontSize: 14 }}
          >
            🌟
          </motion.div>
          
          <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0, position: "relative", zIndex: 1 }}>
            Hello, <span className="gradient-text">{user.name}!</span> 👋
          </h2>
          <p style={{ color: "var(--text-muted)", marginTop: 4, fontSize: 14 }}>
            Here is your financial overview.
          </p>
        </motion.div>

        {/* Savings Goal Progress Bar */}
        <SavingsGoal />

        {/* Summary Cards */}
        <motion.div id="summary" variants={itemVariants}>
          <SummarySection />
        </motion.div>

        {/* Middle Section: Insights on Left, Charts on Right */}
        <motion.div id="charts" variants={itemVariants} style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
        }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <InsightsSection />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <TrendChart />
            <SpendingChart />
          </div>
        </motion.div>

        {/* Transactions Section */}
        <motion.div id="transactions" variants={itemVariants} style={{
          display: "flex", flexDirection: "column", gap: 16, marginTop: 16
        }}>
          {user.role === "admin" && <AddTransaction />}
          
          <div className="glass-card" style={{ padding: "20px 24px" }}>
            <TransactionFilter />
            <div style={{ marginTop: 24 }}>
              <TransactionList />
            </div>
          </div>
        </motion.div>
      </motion.main>

      <footer style={{
        textAlign: "center", padding: "24px", color: "var(--text-muted)", fontSize: 13,
        borderTop: "1px solid var(--border)", marginTop: 40
      }}>
        <p>Made with ❤️ by Abhijeet</p>
      </footer>
    </div>
  );
}

export default App;
