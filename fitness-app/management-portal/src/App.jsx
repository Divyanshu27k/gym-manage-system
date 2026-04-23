import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import AdminDashboard from './pages/admin/AdminDashboard';
import Members from './pages/admin/Members';
import WorkoutPlans from './pages/admin/WorkoutPlans';
import Analytics from './pages/admin/Analytics';
import Settings from './pages/admin/Settings';
import Payments from './pages/admin/Payments';
import Shop from './pages/admin/Shop';
import UserManagement from './pages/admin/UserManagement';
import SuperAdminDashboard from './pages/admin/SuperAdminDashboard';
import LoginPage from './pages/LoginPage';
import CompanySelectPage from './pages/CompanySelectPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CompanyProvider, useCompany } from './context/CompanyContext';

// ── Inner App logic (has access to both contexts) ──────────────────────────────
const AppContent = () => {
  const { isAuthenticated, adminUser, isSuperAdmin, logout } = useAuth();
  const { activeCompany, selectCompany, clearActiveCompany } = useCompany();

  // 1. Not logged in → need to pick a company first (or go to super admin)
  if (!isAuthenticated) {
    // No company selected and no super-admin route → show company selection
    if (!activeCompany) {
      return (
        <CompanySelectPage
          onSelect={(company) => {
            selectCompany(company);
          }}
        />
      );
    }
    // Company selected but not logged in → show login
    return (
      <LoginPage
        company={activeCompany}
        onBack={() => {
          clearActiveCompany();
        }}
      />
    );
  }

  // 2. Company user logged in → show company dashboard
  return (
    <div
      className="flex bg-[var(--color-bg,#0b0f19)] min-h-screen text-white overflow-hidden font-sans transition-colors duration-500"
    >

      <Sidebar />
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/members" element={<Members />} />
        <Route path="/plans" element={<WorkoutPlans />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<AdminDashboard />} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <CompanyProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </CompanyProvider>
  );
}

export default App;
