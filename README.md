# 🌟 Zoorvyn Finance Dashboard

A stunning, premium dark-themed personal finance dashboard built with React, Vite, and Tailwind CSS. Designed with rich micro-animations, glassmorphism, and a deep teal/cyan color palette to provide a highly sophisticated user experience.

## ✨ Features

- **Premium UI/UX:** Advanced glassmorphism effects, dynamic glow borders, and a modern, deep dark mode.
- **Micro-Animations:** Powered by `framer-motion` for staggered entrances, smooth spring transitions, and interactive hover states.
- **Confetti Celebrations:** Enjoy a burst of confetti (via `canvas-confetti`) whenever you successfully log a new income source!
- **Data Visualizations:** Interactive time-based spending charts and trend analyses built reliably with `recharts`.
- **Dynamic Savings Goal Tracker:** Track your financial progress visually with an interactive and auto-updating goal progress bar.
- **Robust Transaction Management:** Create, Read, Update, and Delete (CRUD) tools for your finances. Features include live search, category filtering, and smart sorting logic.
- **Data Persistence:** All transactions, statuses, and app state are securely saved using browser `localStorage` ensuring seamless persistence across sessions.
- **Role-Based Views:** Simulated role-based access control (Admin vs User views). Fully responsive layouts structured securely for all screen sizes.

## 🛠️ Technology Stack

- **Core:** React 19 + Vite
- **Styling:** Tailwind CSS v4 & Custom CSS variables for maximum flexibility
- **Animations:** Framer Motion & Canvas-Confetti
- **Charts:** Recharts
- **Linting:** ESLint with React guidelines

## 📁 Folder Structure

```text
src/
├── assets/           # Images and global SVGs
├── components/       # Reusable React components
│   ├── charts/       # Recharts data visualizations
│   ├── insights/     # AI-like dynamic financial insights
│   ├── layout/       # Navbar and structural elements
│   ├── summary/      # Account Balance cards & Savings Goal tracker
│   └── transactions/ # Transaction lists, Add forms, and Filters
├── context/          # AppContext for global state management
├── data/             # Mock initialization configuration
├── utils/            # Helper functions for formatting logic
├── App.jsx           # Main orchestrator component
└── index.css         # Global tokens, premium effects, and theme variables
```

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### Installation

1. **Clone the repository** (or navigate into the project directory):
   ```bash
   git clone <your-repository-url>
   cd zoorvyn
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the Application:**
   Open [http://localhost:5173](http://localhost:5173) in your browser.

## 💡 Usage Highlights

- **Logging Transactions:** As an admin, use the "Add Transaction" form interface. Selecting the "Income" type triggers a delightful confetti burst!
- **Evaluating Goals:** Modify your entries or receive your internship stipend and watch the Savings Goal tracker automatically update your visual progress.
- **Finding Data:** Use the real-time search bar and category dropdowns in the transaction list to audit specifically where your money is allocated.

## 🤝 Context

This dashboard was transformed and built as a high-quality frontend evaluation project. It successfully demonstrates the ability to craft highly aesthetic, state-persistent frontend experiences while maintaining responsive, error-handled robust code architectures.

---
*Made with ❤️ by Abhijeet*
