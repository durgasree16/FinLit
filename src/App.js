import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Calculator, LineChart, Target } from 'lucide-react';

// Placeholders for Lazily Loaded Pages to keep App.js clean for now
import Dashboard from './pages/Dashboard';
import LearningHub from './pages/LearningHub';
import BudgetPlanner from './pages/BudgetPlanner';
import SipSimulator from './pages/SipSimulator';

function NavItem({ to, icon: Icon, label }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link to={to} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem',
      color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
      background: isActive ? 'rgba(0, 208, 156, 0.1)' : 'transparent',
      fontWeight: isActive ? 600 : 500,
      transition: 'all 0.2s'
    }}>
      <Icon size={20} />
      <span>{label}</span>
    </Link>
  );
}

function Sidebar() {
  return (
    <div style={{
      width: '260px',
      height: '100vh',
      background: 'var(--color-surface)',
      borderRight: '1px solid var(--color-border)',
      padding: '1.5rem',
      position: 'fixed',
      left: 0,
      top: 0,
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{ width: 32, height: 32, background: 'var(--color-primary)', borderRadius: 8 }}></div>
        <h1 style={{ fontSize: '1.5rem', color: 'var(--color-text)' }}>FinLit<span style={{ color: 'var(--color-primary)' }}>.</span></h1>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
        <NavItem to="/learn" icon={BookOpen} label="Learning Hub" />
        <NavItem to="/budget" icon={Calculator} label="Budget Planner" />
        <NavItem to="/simulator" icon={LineChart} label="SIP Simulator" />
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem', background: 'var(--color-bg)', borderRadius: '0.75rem' }}>
        <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Financial Streak</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Target size={16} color="var(--color-primary)" />
          <span style={{ fontWeight: 600 }}>45 Days</span>
        </div>
      </div>

      <div style={{ marginTop: '1rem', fontSize: '0.75rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
        Team No: 1 • FinLit v1.0
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
        <main style={{ marginLeft: '260px', flex: 1, padding: '2rem' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/learn" element={<LearningHub />} />
            <Route path="/budget" element={<BudgetPlanner />} />
            <Route path="/simulator" element={<SipSimulator />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
