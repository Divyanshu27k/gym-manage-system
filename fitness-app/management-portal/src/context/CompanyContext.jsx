import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CompanyContext = createContext(null);

// ── Seed data ─────────────────────────────────────────────────────────────────
const SEED_COMPANIES = [
  {
    id: 'comp-001',
    name: 'XYZ Fit Gym',
    slug: 'xyz-fit-gym',
    city: 'Rajkot',
    logo: '💪',
    primaryColor: '#22c55e',
    ownerName: 'Rohan Shah',
    ownerEmail: 'rohan@xyzfit.com',
    phone: '+91 98765 43210',
    address: '12, Kalawad Road, Rajkot, Gujarat',
    status: 'active',
    createdAt: '2024-01-15',
    subscription: {
      plan: 'Professional',
      startDate: '2026-01-15',
      expiryDate: '2026-07-15',
      price: 4999,
    },
    stats: { members: 284, revenue: 142000, trainers: 8 },
  },
  {
    id: 'comp-002',
    name: 'ABC Gym',
    slug: 'abc-gym',
    city: 'Delhi',
    logo: '🏋',
    primaryColor: '#3b82f6',
    ownerName: 'Priya Verma',
    ownerEmail: 'priya@abcgym.com',
    phone: '+91 99887 76655',
    address: 'Sector 18, Noida, Delhi NCR',
    status: 'active',
    createdAt: '2024-03-01',
    subscription: {
      plan: 'Starter',
      startDate: '2025-12-01',
      expiryDate: '2026-03-01',
      price: 1999,
    },
    stats: { members: 127, revenue: 64000, trainers: 4 },
  },
  {
    id: 'comp-003',
    name: 'PowerHouse Fitness',
    slug: 'powerhouse-fitness',
    city: 'Mumbai',
    logo: '🔥',
    primaryColor: '#f97316',
    ownerName: 'Amit Nair',
    ownerEmail: 'amit@powerhouse.com',
    phone: '+91 91234 56789',
    address: 'Andheri West, Mumbai, Maharashtra',
    status: 'suspended',
    createdAt: '2023-11-10',
    subscription: {
      plan: 'Enterprise',
      startDate: '2025-06-10',
      expiryDate: '2025-12-10',
      price: 9999,
    },
    stats: { members: 0, revenue: 0, trainers: 0 },
  },
];

const PLANS = [
  { id: 'starter', name: 'Starter', price: 1999, maxMembers: 100, features: ['Up to 100 members', 'Basic Analytics', 'Email Support'] },
  { id: 'professional', name: 'Professional', price: 4999, maxMembers: 500, features: ['Up to 500 members', 'Advanced Analytics', 'Priority Support', 'Custom Branding'] },
  { id: 'enterprise', name: 'Enterprise', price: 9999, maxMembers: 999999, features: ['Unlimited members', 'Full Analytics Suite', '24/7 Phone Support', 'Custom Domain', 'API Access'] },
];

const getSubStatus = (company) => {
  if (company.status === 'suspended') return 'suspended';
  if (company.status === 'blocked') return 'blocked';
  const now = new Date();
  const exp = new Date(company.subscription?.expiryDate);
  const diff = Math.ceil((exp - now) / (1000 * 60 * 60 * 24));
  if (diff < 0) return 'expired';
  if (diff <= 14) return 'expiring';
  return 'active';
};

const loadCompanies = () => {
  try {
    const saved = localStorage.getItem('mgym-companies');
    if (saved) return JSON.parse(saved);
  } catch (_) {}
  localStorage.setItem('mgym-companies', JSON.stringify(SEED_COMPANIES));
  return SEED_COMPANIES;
};

const saveCompanies = (list) => localStorage.setItem('mgym-companies', JSON.stringify(list));

// ── Notifications ─────────────────────────────────────────────────────────────
const loadNotifications = () => {
  try {
    const saved = localStorage.getItem('mgym-notifications');
    if (saved) return JSON.parse(saved);
  } catch (_) {}
  return [];
};
const saveNotifications = (n) => localStorage.setItem('mgym-notifications', JSON.stringify(n));

export const CompanyProvider = ({ children }) => {
  const [companies, setCompanies] = useState(loadCompanies);
  const [activeCompany, setActiveCompany] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mgym-active-company')); } catch (_) { return null; }
  });
  const [notifications, setNotifications] = useState(loadNotifications);

  // Persist
  useEffect(() => { saveCompanies(companies); }, [companies]);
  useEffect(() => { saveNotifications(notifications); }, [notifications]);
  useEffect(() => {
    if (activeCompany) localStorage.setItem('mgym-active-company', JSON.stringify(activeCompany));
    else localStorage.removeItem('mgym-active-company');
  }, [activeCompany]);

  // ── Company CRUD ─────────────────────────────────────────────────────────
  const addCompany = useCallback((data) => {
    const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newCompany = {
      ...data,
      id: 'comp-' + Date.now(),
      slug,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      stats: { members: 0, revenue: 0, trainers: 0 },
      subscription: {
        plan: data.subscriptionPlan || 'Starter',
        startDate: new Date().toISOString().split('T')[0],
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        price: PLANS.find(p => p.name === (data.subscriptionPlan || 'Starter'))?.price || 1999,
      },
    };
    setCompanies(prev => [newCompany, ...prev]);
    return newCompany;
  }, []);

  const updateCompany = useCallback((id, data) => {
    setCompanies(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
    if (activeCompany?.id === id) setActiveCompany(prev => ({ ...prev, ...data }));
  }, [activeCompany]);

  const deleteCompany = useCallback((id) => {
    setCompanies(prev => prev.filter(c => c.id !== id));
    if (activeCompany?.id === id) setActiveCompany(null);
  }, [activeCompany]);

  const toggleCompanyStatus = useCallback((id) => {
    setCompanies(prev => prev.map(c => {
      if (c.id !== id) return c;
      const newStatus = c.status === 'active' ? 'blocked' : 'active';
      return { ...c, status: newStatus };
    }));
  }, []);

  const renewSubscription = useCallback((id, plan, months = 6) => {
    const planData = PLANS.find(p => p.name === plan) || PLANS[0];
    const expiry = new Date(Date.now() + months * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    setCompanies(prev => prev.map(c => c.id !== id ? c : {
      ...c,
      status: 'active',
      subscription: {
        plan,
        startDate: new Date().toISOString().split('T')[0],
        expiryDate: expiry,
        price: planData.price,
      }
    }));
  }, []);

  // ── Notifications ─────────────────────────────────────────────────────────
  const sendNotification = useCallback((companyId, message, type = 'info') => {
    const notif = {
      id: 'n-' + Date.now(),
      companyId,
      message,
      type,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [notif, ...prev]);
  }, []);

  const markNotifRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  }, []);

  const selectCompany = useCallback((company) => {
    setActiveCompany(company);
    localStorage.setItem('mgym-active-company', JSON.stringify(company));
  }, []);

  const clearActiveCompany = useCallback(() => {
    setActiveCompany(null);
    localStorage.removeItem('mgym-active-company');
  }, []);

  // Computed
  const getCompanyById = (id) => companies.find(c => c.id === id);
  const getCompanyBySlug = (slug) => companies.find(c => c.slug === slug);
  const companiesWithStatus = companies.map(c => ({ ...c, subStatus: getSubStatus(c) }));
  const activeCount = companiesWithStatus.filter(c => c.subStatus === 'active').length;
  const expiredCount = companiesWithStatus.filter(c => c.subStatus === 'expired' || c.subStatus === 'suspended').length;
  const expiringCount = companiesWithStatus.filter(c => c.subStatus === 'expiring').length;

  return (
    <CompanyContext.Provider value={{
      companies: companiesWithStatus,
      activeCompany,
      notifications,
      plans: PLANS,
      // Actions
      addCompany,
      updateCompany,
      deleteCompany,
      toggleCompanyStatus,
      renewSubscription,
      sendNotification,
      markNotifRead,
      selectCompany,
      clearActiveCompany,
      getCompanyById,
      getCompanyBySlug,
      // Aggregates
      activeCount,
      expiredCount,
      expiringCount,
      getSubStatus,
    }}>
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompany = () => useContext(CompanyContext);
