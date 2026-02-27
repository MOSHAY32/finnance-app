import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import MyPropertiesPage from './pages/MyPropertiesPage'
import DashboardPage from './pages/DashbordPage'
import HistoryPage from './pages/HistoryPage'
import CreateMonthlyBudget from './pages/CreateMonthlyBudget'
import TransactionsPage from './pages/TransactionsPage'
import LandingPage from './pages/LandingPage'
import Stocks from './pages/Stocks'



function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <aside className="sidebar">
        <div className="brand">
        <div className="logo-box">
          <div className="logo-icon">MM</div>
          <div className="logo-text">
            <span className="logo-my">My</span>
            <span className="logo-money">Money</span>
          </div>
        </div>
      </div>       
        <nav className="nav">
            <NavLink to="/" end className="nav-link">
              Dashboard
            </NavLink>
            <NavLink to="/monthly-form" className="nav-link">
              Create monthly report
            </NavLink>
            <NavLink to="/my properties" className="nav-link">
            my properties
            </NavLink>
            
            <NavLink to="/History" className="nav-link">
              History
            </NavLink>
            <NavLink to="/landing-page" className="nav-link">
              Landing Page
            </NavLink>
            <NavLink to="/stocks-page" className="nav-link">
              My Stocks
            </NavLink>
          </nav>
        </aside>
        <main className="main">
          
          <section className="content">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/landing-page" element={<LandingPage />} />
              <Route path="/monthly-form" element={<CreateMonthlyBudget />} />
              <Route path="/my properties" element={<MyPropertiesPage />} />
              <Route path="/History" element={<HistoryPage />} />
              <Route path="/stocks-page" element={<Stocks />} />
            
            </Routes>
          </section>
        </main>
      </div>
    </BrowserRouter>
  )
}


// Placeholder empty pages
//const TransactionsPage = () => <div>Transactions page</div>
//const BudgetsPage = () => <div>Budgets page</div>
//const SettingsPage = () => <div>Settings page</div>

export default App
