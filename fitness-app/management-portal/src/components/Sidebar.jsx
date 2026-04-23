import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Activity, Users, Home, TrendingUp, Settings, Dumbbell,
  CreditCard, LogOut, ShoppingBag, X, UserCog, Building2, ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useCompany } from '../context/CompanyContext';

// ─── Role-based menu ──────────────────────────────────────────────────────────
const ALL_MENU = [
  { icon: Home,        label: 'Dashboard',      path: '/',         roles: ['COMPANY_ADMIN', 'manager', 'receptionist', 'trainer'] },
  { icon: Users,       label: 'Members',         path: '/members',  roles: ['COMPANY_ADMIN', 'manager', 'receptionist', 'trainer'] },
  { icon: Dumbbell,    label: 'Workout Plans',   path: '/plans',    roles: ['COMPANY_ADMIN', 'manager', 'trainer'] },
  { icon: CreditCard,  label: 'Payments',        path: '/payments', roles: ['COMPANY_ADMIN', 'manager', 'receptionist'] },
  { icon: ShoppingBag, label: 'Shop',            path: '/shop',     roles: ['COMPANY_ADMIN', 'manager', 'trainer'] },
  { icon: TrendingUp,  label: 'Analytics',       path: '/analytics',roles: ['COMPANY_ADMIN', 'manager', 'trainer'] },
  { icon: UserCog,     label: 'User Management', path: '/users',    roles: ['COMPANY_ADMIN'] },
  { icon: Settings,    label: 'Settings',        path: '/settings', roles: ['COMPANY_ADMIN', 'manager'] },
];

// ─── Sidebar Content ───────────────────────────────────────────────────────────
const SidebarContent = ({ onClose }) => {
  const { logout, adminUser } = useAuth();
  const { activeCompany, clearActiveCompany } = useCompany();
  const userRole = adminUser?.role || 'receptionist';
  const visibleItems = ALL_MENU.filter(item => item.roles.includes(userRole));

  const handleSwitchGym = () => {
    logout();
    clearActiveCompany();
  };

  return (
    <div className="flex flex-col h-full py-8">
      {/* Close button — mobile only */}
      {onClose && (
        <button onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors z-10">
          <X size={20} />
        </button>
      )}

      {/* Company Brand */}
      <div className="px-6 mb-6 z-10">
        <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/8 rounded-2xl">
          {activeCompany && (
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl border border-white/10 flex-shrink-0"
              style={{ background: `${activeCompany.primaryColor || '#22c55e'}20` }}
            >
              {activeCompany.logo || '🏋'}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-bold text-white truncate">
              {activeCompany?.name || 'FitPro Suite'}
            </h2>
            <p className="text-[10px] text-gray-500 truncate">
              {activeCompany?.city || 'Admin Console'}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 w-full px-4 z-10 flex-1">
        {visibleItems.map((item, idx) => (
          <NavLink
            key={idx}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 font-medium text-sm ${
                isActive
                  ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/10 text-green-400 border border-green-500/20 shadow-lg shadow-green-500/5'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 hover:translate-x-1'
              }`
            }
            style={({ isActive }) => isActive && activeCompany?.primaryColor ? {
              background: `linear-gradient(to right, ${activeCompany.primaryColor}25, transparent)`,
              borderColor: `${activeCompany.primaryColor}35`,
              color: activeCompany.primaryColor,
              boxShadow: `0 4px 20px ${activeCompany.primaryColor}10`,
            } : {}}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="px-4 w-full z-10 mt-auto space-y-3">
        {/* Switch Gym */}
        <button
          onClick={handleSwitchGym}
          className="w-full flex items-center gap-3 px-4 py-3 bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 text-blue-400 hover:text-blue-300 rounded-2xl transition-all font-medium text-sm"
        >
          <Building2 size={16} />
          <span>Switch Gym</span>
        </button>

        {/* Sign Out */}
        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={() => { logout(); }}
          className="w-full flex items-center gap-3 px-4 py-3 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-2xl transition-all font-medium text-sm"
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </motion.button>

        {/* Profile */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-3 border border-white/5 flex items-center gap-3 shadow-xl">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-green-400 to-blue-500 p-[2px] flex-shrink-0">
            <img
              src={adminUser?.avatar || 'https://i.pravatar.cc/150?img=11'}
              alt="User"
              className="w-full h-full rounded-full object-cover border-2 border-gray-900"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-white truncate">{adminUser?.name || 'Admin'}</h4>
            <p className="text-[10px] text-green-400 capitalize truncate">{userRole.replace('_', ' ')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Sidebar Component ─────────────────────────────────────────────────────────
const Sidebar = () => {
  const { mobileMenuOpen, closeMobileMenu, sidebarOpen } = useAuth();

  return (
    <>
      {/* Desktop sidebar */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            key="desktop-sidebar"
            initial={{ width: 0, opacity: 0, marginLeft: 0 }}
            animate={{ width: 260, opacity: 1, marginLeft: 16 }}
            exit={{ width: 0, opacity: 0, marginLeft: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="glass-panel mt-4 mb-4 rounded-3xl hidden md:flex flex-col border border-white/5 shadow-2xl relative overflow-hidden flex-shrink-0"
          >
            <div className="absolute top-0 left-0 w-full h-32 bg-green-500/8 blur-3xl rounded-full pointer-events-none" />
            <SidebarContent />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed top-0 left-0 h-full w-72 z-[90] bg-[#0d1220] border-r border-white/10 shadow-2xl flex flex-col md:hidden relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-32 bg-green-500/8 blur-3xl rounded-full pointer-events-none" />
              <SidebarContent onClose={closeMobileMenu} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
