import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './core/context/AuthContext';
import { ThemeProvider } from './core/context/ThemeContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import InventoryPage from './features/inventory/InventoryPage';
import BillingPage from './features/billing/BillingPage';
import LedgerPage from './features/ledger/LedgerPage';
import UserRoles from './features/settings/UserRoles';
import SuppliersPage from './features/suppliers/SuppliersPage';

// Protected Route Guard
const ProtectedRoute = ({ children, role }) => {
  const { user, loading, hasPermission } = useAuth();

  if (loading) return <div className="h-screen w-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (role && !hasPermission(role)) return <Navigate to="/" />;

  return children;
};

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <Routes>
            {/* Auth Routes */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            {/* Application Routes */}
            <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/inventory" element={<InventoryPage />} />
              <Route path="/billing" element={<BillingPage />} />
              <Route path="/suppliers" element={<SuppliersPage />} />
              <Route path="/ledger" element={<LedgerPage />} />
              
              {/* Admin Only Route */}
              <Route path="/users" element={
                <ProtectedRoute role="admin">
                  <UserRoles />
                </ProtectedRoute>
              } />
            </Route>
          </Routes>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;