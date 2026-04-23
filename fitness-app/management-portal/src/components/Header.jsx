import React, { useState, useEffect } from 'react';
import { Search, Bell, Menu, UserPlus, CreditCard, X, Shield, AlertTriangle, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useCompany } from '../context/CompanyContext';

const Header = () => {
  const { adminUser, toggleMobileMenu, toggleSidebar } = useAuth();
  const { activeCompany, notifications, getSubStatus } = useCompany();
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchBox, setShowSearchBox] = useState(false);
  const [apiNotifs, setApiNotifs] = useState([]);

  const adminId = adminUser?.uid || 'ADM-UNKNOWN';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  // Check current company subscription
  const subStatus = activeCompany ? getSubStatus(activeCompany) : null;
  const isExpired = subStatus === 'expired';
  const isExpiring = subStatus === 'expiring';

  // Days left
  const daysLeft = activeCompany?.subscription?.expiryDate
    ? Math.ceil((new Date(activeCompany.subscription.expiryDate) - new Date()) / (1000 * 60 * 60 * 24))
    : null;

  // Company notifications
  const companyNotifs = activeCompany
    ? notifications.filter(n => n.companyId === activeCompany.id && !n.isRead)
    : [];

  useEffect(() => {
    const buildNotifications = async () => {
      try {
        const [payRes, memRes] = await Promise.all([
          fetch('http://localhost:8080/api/payments'),
          fetch('http://localhost:8080/api/members')
        ]);
        const payments = await payRes.json();
        const members = await memRes.json();

        const payNotifs = payments.slice(-3).reverse().map(p => ({
          id: `pay-${p.id}`, type: 'payment',
          text: `₹${p.totalAmount?.toLocaleString()} received from ${p.memberName}`,
          time: p.paymentDate || 'Recently',
          icon: CreditCard, color: 'text-green-400 bg-green-400/20'
        }));
        const memNotifs = members.slice(-2).reverse().map(m => ({
          id: `mem-${m.id}`, type: 'join',
          text: `${m.name} joined with ${m.plan}`,
          time: m.joinDate || 'Recently',
          icon: UserPlus, color: 'text-blue-400 bg-blue-400/20'
        }));
        setApiNotifs([...payNotifs, ...memNotifs]);
      } catch (_) {
        setApiNotifs([]);
      }
    };
    buildNotifications();
  }, []);

  const allNotifs = [...companyNotifs.map(n => ({
    id: n.id, type: n.type,
    text: n.message, time: new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    icon: Bell, color: n.type === 'warning' ? 'text-amber-400 bg-amber-400/20' : 'text-blue-400 bg-blue-400/20'
  })), ...apiNotifs];

  return (
    <div className="mb-8 w-full">
      {/* Subscription Warning Banner */}
      <AnimatePresence>
        {(isExpired || isExpiring) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={`mb-5 flex items-center gap-3 px-5 py-3.5 rounded-2xl text-sm font-medium border ${
              isExpired
                ? 'bg-red-500/15 border-red-500/25 text-red-400'
                : 'bg-amber-500/15 border-amber-500/25 text-amber-400'
            }`}
          >
            <AlertTriangle size={16} className="flex-shrink-0" />
            {isExpired
              ? `⚠️ Your gym's subscription has expired. Dashboard access may be limited. Contact the Founder to renew.`
              : `⚠️ Subscription expiring in ${daysLeft} day${daysLeft === 1 ? '' : 's'}. Please contact the Founder to renew.`
            }
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Row */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 w-full relative z-50"
      >
        {/* Hamburger */}
        <button
          onClick={() => { toggleSidebar(); toggleMobileMenu(); }}
          className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
        >
          <Menu size={22} />
        </button>

        <div className="flex-1 flex justify-between items-center gap-4">
          {/* Title */}
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Dashboard Overview
            </h1>
            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
              <p className="text-gray-400 text-sm">
                {greeting}, <span className="text-[var(--color-primary)] font-semibold">{adminUser?.name || 'Admin'}</span>!
              </p>
              {activeCompany && (
                <div className="flex items-center gap-1.5 text-[11px] bg-white/5 border border-white/10 text-gray-500 px-2.5 py-1 rounded-full">
                  <Building2 size={10} className="text-[var(--color-primary)]" />
                  <span>{activeCompany.name} · {activeCompany.city}</span>
                </div>
              )}
              <span className="flex items-center gap-1 text-[11px] bg-white/5 border border-white/10 text-gray-500 px-2.5 py-1 rounded-full font-mono">
                <Shield size={10} className="text-[var(--color-primary)]" />
                {adminId}
              </span>
            </div>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3 relative">
            {/* Search */}
            <div className="relative hidden lg:block z-50">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                type="text" placeholder="Search..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setShowSearchBox(e.target.value.length > 0); }}
                className="bg-white/5 border border-white/10 text-white text-sm rounded-full pl-9 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500/30 w-52 focus:w-64 transition-all"
              />
              <AnimatePresence>
                {showSearchBox && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="absolute top-12 right-0 w-64 glass-panel rounded-2xl shadow-2xl border border-white/10 p-3">
                    <p className="text-sm text-gray-400 text-center">No results for "{searchQuery}"</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notifications */}
            <div className="relative z-50">
              <button
                onClick={() => setShowNotifications(v => !v)}
                className="relative p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors"
              >
                <Bell size={18} className="text-gray-300" />
                {allNotifs.length > 0 && (
                  <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-[var(--color-bg,#0b0f19)] rounded-full" />
                )}
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute top-12 right-0 w-80 glass-panel border border-white/10 rounded-2xl shadow-2xl p-4 origin-top-right"
                  >
                    <div className="flex justify-between items-center mb-3 border-b border-white/10 pb-2">
                      <h3 className="font-bold text-white text-sm">Notifications ({allNotifs.length})</h3>
                      <button onClick={() => setShowNotifications(false)} className="text-gray-500 hover:text-white"><X size={14} /></button>
                    </div>
                    {allNotifs.length === 0 ? (
                      <p className="text-sm text-gray-500 text-center py-4">No new notifications</p>
                    ) : (
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {allNotifs.map(n => (
                          <div key={n.id} className="flex gap-3 items-start p-2 hover:bg-white/5 rounded-xl transition-colors cursor-pointer">
                            <div className={`p-2 rounded-xl mt-0.5 flex-shrink-0 ${n.color}`}><n.icon size={14} /></div>
                            <div className="min-w-0">
                              <p className="text-sm text-gray-200 leading-snug">{n.text}</p>
                              <span className="text-xs text-gray-500">{n.time}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.header>
    </div>
  );
};

export default Header;
