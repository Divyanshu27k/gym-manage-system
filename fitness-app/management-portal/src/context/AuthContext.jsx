import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// SUPER ADMIN (Founder) credential - company-independent
const SUPER_ADMIN = {
  id: 'sa-root',
  name: 'Founder Admin',
  username: 'founder',
  password: 'founder@123',
  role: 'SUPER_ADMIN',
  status: 'Active',
  email: 'founder@fitprosuite.com',
  avatar: 'https://i.pravatar.cc/150?img=57',
};

const getOrCreateAdminId = () => {
  let id = localStorage.getItem('admin-uid');
  if (!id) {
    id = 'ADM-' + Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + Date.now().toString(36).toUpperCase();
    localStorage.setItem('admin-uid', id);
  }
  return id;
};

// Company-scoped user storage key
const usersKey = (companyId) => `mgym-users-${companyId}`;

const getCompanyUsers = (companyId) => {
  try {
    const saved = localStorage.getItem(usersKey(companyId));
    if (saved) return JSON.parse(saved);
  } catch (_) {}
  // Default admin for each company
  const defaults = [
    {
      id: `u-${companyId}-1`,
      name: 'Gym Admin',
      username: 'admin',
      password: 'admin123',
      role: 'COMPANY_ADMIN',
      status: 'Active',
      email: `admin@${companyId}.com`,
      avatar: 'https://i.pravatar.cc/150?img=11',
      companyId,
    }
  ];
  localStorage.setItem(usersKey(companyId), JSON.stringify(defaults));
  return defaults;
};

export const saveCompanyUsers = (companyId, users) => {
  localStorage.setItem(usersKey(companyId), JSON.stringify(users));
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem('mgym-auth') === 'true'
  );
  const [adminUser, setAdminUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mgym-admin-user')); } catch (_) { return null; }
  });
  const [loginError, setLoginError] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setMobileMenuOpen(p => !p);
  const closeMobileMenu = () => setMobileMenuOpen(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const toggleSidebar = () => setSidebarOpen(p => !p);

  /**
   * Login flow:
   * - companyId === null → check SUPER_ADMIN credentials
   * - companyId !== null → check company user list
   */
  const login = (username, password, companyId = null) => {
    // ── Super Admin login ──────────────────────────────────────────────────
    if (!companyId || companyId === 'SUPER_ADMIN') {
      if (username === SUPER_ADMIN.username && password === SUPER_ADMIN.password) {
        const uid = getOrCreateAdminId();
        const user = {
          name: SUPER_ADMIN.name,
          username: SUPER_ADMIN.username,
          uid,
          role: 'SUPER_ADMIN',
          email: SUPER_ADMIN.email,
          avatar: SUPER_ADMIN.avatar,
          companyId: null,
          loginTime: new Date().toISOString(),
        };
        setAdminUser(user);
        setIsAuthenticated(true);
        localStorage.setItem('mgym-auth', 'true');
        localStorage.setItem('mgym-admin-user', JSON.stringify(user));
        setLoginError('');
        return true;
      } else {
        setLoginError('Invalid Super Admin credentials.');
        return false;
      }
    }

    // ── Company user login ─────────────────────────────────────────────────
    const companyUsers = getCompanyUsers(companyId);
    const matched = companyUsers.find(u => u.username === username && u.password === password);

    if (matched) {
      if (matched.status !== 'Active') {
        setLoginError('Your account is inactive. Contact your Gym Admin.');
        return false;
      }
      const uid = getOrCreateAdminId();
      const user = {
        name: matched.name,
        username: matched.username,
        uid,
        role: matched.role,
        email: matched.email,
        avatar: matched.avatar,
        companyId,
        loginTime: new Date().toISOString(),
      };
      // Update lastLogin
      const updated = companyUsers.map(u =>
        u.id === matched.id ? { ...u, lastLogin: new Date().toISOString().split('T')[0] } : u
      );
      saveCompanyUsers(companyId, updated);
      setAdminUser(user);
      setIsAuthenticated(true);
      localStorage.setItem('mgym-auth', 'true');
      localStorage.setItem('mgym-admin-user', JSON.stringify(user));
      setLoginError('');
      return true;
    } else {
      setLoginError('Invalid username or password. Please try again.');
      return false;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAdminUser(null);
    localStorage.removeItem('mgym-auth');
    localStorage.removeItem('mgym-admin-user');
  };

  const isSuperAdmin = adminUser?.role === 'SUPER_ADMIN';
  const isCompanyAdmin = adminUser?.role === 'COMPANY_ADMIN';

  return (
    <AuthContext.Provider value={{
      isAuthenticated, adminUser, login, logout, loginError, setLoginError,
      mobileMenuOpen, toggleMobileMenu, closeMobileMenu,
      sidebarOpen, toggleSidebar,
      isSuperAdmin, isCompanyAdmin,
      getCompanyUsers, saveCompanyUsers,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
