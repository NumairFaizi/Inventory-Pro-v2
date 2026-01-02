import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Package, Receipt, Database, 
  Users, Truck, LogOut, Moon, Sun, Menu, X 
} from 'lucide-react';
import { useAuth } from '../core/context/AuthContext';
import { useTheme } from '../core/context/ThemeContext';

const MainLayout = () => {
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Inventory', icon: <Package size={20} />, path: '/inventory' },
    { name: 'Billing / POS', icon: <Receipt size={20} />, path: '/billing' },
    { name: 'Suppliers', icon: <Truck size={20} />, path: '/suppliers' },
    { name: 'Sales Ledger', icon: <Database size={20} />, path: '/ledger' },
    { name: 'Staff Management', icon: <Users size={20} />, path: '/users', role: 'admin' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className={`flex h-screen bg-slate-50 ${darkMode ? 'dark' : ''}`}>
      {/* 1. Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 transition-all duration-300 flex flex-col`}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
          {isSidebarOpen && <span className="text-white font-bold text-lg tracking-wider">INVPRO</span>}
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-slate-400 hover:text-white">
            {isSidebarOpen ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>

        <nav className="flex-1 mt-6 px-3 space-y-1">
          {menuItems.map((item) => (
            (!item.role || item.role === user?.role) && (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center px-3 py-3 rounded-lg transition-colors group
                  ${isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                `}
              >
                <span className="shrink-0">{item.icon}</span>
                {isSidebarOpen && <span className="ml-3 font-medium">{item.name}</span>}
              </NavLink>
            )
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center px-3 py-3 text-slate-400 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="ml-3 font-medium">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* 2. Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="text-sm font-medium text-slate-500">
             Electron Local Environment | System Status: <span className="text-emerald-500 font-bold">Online</span>
          </div>
          
          <div className="flex items-center gap-6">
            <button onClick={toggleTheme} className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              {darkMode ? <Sun size={20}/> : <Moon size={20}/>}
            </button>
            <div className="flex items-center gap-3 border-l pl-6">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800">{user?.name || 'Store Admin'}</p>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">{user?.role || 'Administrator'}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm">
                {user?.name?.[0] || 'A'}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <section className="flex-1 overflow-y-auto bg-slate-50">
          <Outlet /> {/* This renders the selected page: Dashboard, Inventory, etc. */}
        </section>
      </main>
    </div>
  );
};

export default MainLayout;