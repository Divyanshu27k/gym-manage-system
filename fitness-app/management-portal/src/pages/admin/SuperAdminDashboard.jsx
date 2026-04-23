import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, Users, CreditCard, TrendingUp, Plus, Edit, Trash2, X,
  CheckCircle, AlertTriangle, XCircle, Bell, RefreshCw, Shield,
  MapPin, Activity, ChevronDown, Search, BarChart3, Crown, Eye, Lock,
  Send, Calendar, Zap
} from 'lucide-react';
import { useCompany } from '../../context/CompanyContext';

// ── Helpers ───────────────────────────────────────────────────────────────────
const StatusIcon = ({ status, size = 14 }) => {
  if (status === 'active')    return <CheckCircle size={size} className="text-green-400" />;
  if (status === 'expiring')  return <AlertTriangle size={size} className="text-amber-400" />;
  if (status === 'expired')   return <XCircle size={size} className="text-red-400" />;
  return <XCircle size={size} className="text-gray-500" />;
};

const SubBadge = ({ status }) => {
  const cfg = {
    active:    'bg-green-500/15 text-green-400 border-green-500/25',
    expiring:  'bg-amber-500/15 text-amber-400 border-amber-500/25',
    expired:   'bg-red-500/15 text-red-400 border-red-500/25',
    suspended: 'bg-gray-500/15 text-gray-400 border-gray-500/25',
    blocked:   'bg-red-700/15 text-red-500 border-red-700/25',
  };
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wider ${cfg[status] || cfg.active}`}>
      <StatusIcon status={status} size={10} />{status}
    </span>
  );
};

const daysLeft = (dateStr) => {
  const diff = Math.ceil((new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24));
  return diff;
};

// ── Add/Edit Company Modal ────────────────────────────────────────────────────
const CompanyModal = ({ company, plans, onSave, onClose }) => {
  const [form, setForm] = useState(company ? {
    name: company.name, city: company.city, logo: company.logo,
    primaryColor: company.primaryColor, ownerName: company.ownerName,
    ownerEmail: company.ownerEmail, phone: company.phone, address: company.address,
    subscriptionPlan: company.subscription?.plan || 'Starter',
  } : {
    name: '', city: '', logo: '🏋', primaryColor: '#22c55e',
    ownerName: '', ownerEmail: '', phone: '', address: '', subscriptionPlan: 'Starter',
  });

  const EMOJIS = ['🏋', '💪', '🔥', '⚡', '🏃', '🎯', '🥊', '🏆', '💥', '🦾'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93 }}
        className="bg-[#0a0f1c] border border-white/10 rounded-3xl p-8 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-7">
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="p-2 bg-green-500/20 rounded-xl"><Building2 size={22} className="text-green-400" /></span>
            {company ? 'Edit Gym' : 'Add New Gym'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors"><X size={20} /></button>
        </div>

        <form onSubmit={e => { e.preventDefault(); onSave(form); }} className="space-y-5">
          {/* Logo picker */}
          <div>
            <label className="text-xs font-semibold text-gray-400 mb-2 block">Gym Logo / Emoji</label>
            <div className="flex gap-2 flex-wrap">
              {EMOJIS.map(e => (
                <button key={e} type="button" onClick={() => setForm(f => ({ ...f, logo: e }))}
                  className={`w-10 h-10 rounded-xl text-xl transition-all ${form.logo === e ? 'bg-green-500/30 border-2 border-green-500 scale-110' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}>
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-400 mb-1 block">Gym Name *</label>
              <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="XYZ Fit Gym"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-400 mb-1 block">City *</label>
              <input required value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                placeholder="Rajkot"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-400 mb-1 block">Owner Name *</label>
              <input required value={form.ownerName} onChange={e => setForm(f => ({ ...f, ownerName: e.target.value }))}
                placeholder="Rohan Shah"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-400 mb-1 block">Owner Email *</label>
              <input required type="email" value={form.ownerEmail} onChange={e => setForm(f => ({ ...f, ownerEmail: e.target.value }))}
                placeholder="owner@gym.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-400 mb-1 block">Phone</label>
              <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                placeholder="+91 98765 43210"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-400 mb-1 block">Subscription Plan</label>
              <select value={form.subscriptionPlan} onChange={e => setForm(f => ({ ...f, subscriptionPlan: e.target.value }))}
                className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none">
                {plans.map(p => <option key={p.id} value={p.name}>{p.name} – ₹{p.price.toLocaleString()}/mo</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-400 mb-1 block">Address</label>
            <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
              placeholder="Street, Area, City, State"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-colors text-sm font-medium">
              Cancel
            </button>
            <button type="submit"
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:brightness-110 text-white font-semibold transition-all shadow-lg text-sm">
              {company ? 'Save Changes' : 'Create Gym'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

// ── Notification Modal ─────────────────────────────────────────────────────────
const NotifModal = ({ companies, onSend, onClose }) => {
  const [form, setForm] = useState({ companyId: 'all', message: '', type: 'info' });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.93 }}
        className="bg-[#0a0f1c] border border-white/10 rounded-3xl p-8 w-full max-w-md shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Bell size={20} className="text-yellow-400" /> Send Notification
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl text-gray-400"><X size={18} /></button>
        </div>
        <form onSubmit={e => { e.preventDefault(); onSend(form); onClose(); }} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-400 mb-1 block">Send To</label>
            <select value={form.companyId} onChange={e => setForm(f => ({ ...f, companyId: e.target.value }))}
              className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none">
              <option value="all">All Gyms</option>
              {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-400 mb-1 block">Type</label>
            <div className="flex gap-2">
              {['info', 'warning', 'success'].map(t => (
                <button key={t} type="button" onClick={() => setForm(f => ({ ...f, type: t }))}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${form.type === t ? 'border-green-500 bg-green-500/20 text-green-400' : 'border-white/10 bg-white/5 text-gray-400'}`}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-400 mb-1 block">Message *</label>
            <textarea required rows={3} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              placeholder="Your subscription expires in 7 days. Please renew to avoid interruption."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40 resize-none" />
          </div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 text-sm">Cancel</button>
            <button type="submit"
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-500 text-white font-bold text-sm flex items-center justify-center gap-2">
              <Send size={14} /> Send
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

// ── Main Super Admin Dashboard ────────────────────────────────────────────────
const SuperAdminDashboard = ({ onBack }) => {
  const {
    companies, plans,
    addCompany, updateCompany, deleteCompany, toggleCompanyStatus, renewSubscription,
    sendNotification, notifications,
    activeCount, expiredCount, expiringCount,
  } = useCompany();

  const [view, setView] = useState('overview'); // overview | companies | notifications
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // null | 'add' | 'edit' | 'delete' | 'renew' | 'notif'
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [toast, setToast] = useState('');
  const [renewForm, setRenewForm] = useState({ plan: 'Professional', months: 6 });

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const totalRevenue = companies.reduce((a, c) => a + (c.stats?.revenue || 0), 0);
  const totalMembers = companies.reduce((a, c) => a + (c.stats?.members || 0), 0);

  const filtered = companies.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleSaveCompany = (data) => {
    if (selectedCompany) {
      updateCompany(selectedCompany.id, data);
      showToast('✅ Gym updated successfully!');
    } else {
      addCompany(data);
      showToast('✅ New gym created!');
    }
    setModal(null);
    setSelectedCompany(null);
  };

  const handleDelete = () => {
    deleteCompany(selectedCompany.id);
    showToast('🗑 Gym removed.');
    setModal(null);
    setSelectedCompany(null);
  };

  const handleRenew = () => {
    renewSubscription(selectedCompany.id, renewForm.plan, renewForm.months);
    showToast('✅ Subscription renewed!');
    setModal(null);
    setSelectedCompany(null);
  };

  const handleSendNotif = ({ companyId, message, type }) => {
    if (companyId === 'all') {
      companies.forEach(c => sendNotification(c.id, message, type));
      showToast(`📣 Notification sent to all ${companies.length} gyms!`);
    } else {
      sendNotification(companyId, message, type);
      showToast('📣 Notification sent!');
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-[#060b14] text-white flex flex-col relative overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-150px] right-[-150px] w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-[#0d1220] border border-white/10 text-white px-6 py-3 rounded-2xl shadow-xl text-sm font-medium">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-white/5 bg-white/[0.02] backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-yellow-400 to-amber-500 rounded-xl shadow-lg shadow-yellow-500/30">
              <Crown size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-white">Super Admin Panel</h1>
              <p className="text-[11px] text-gray-500">Founder · Global Dashboard</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setModal('notif')}
            className="relative p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
          >
            <Bell size={18} className="text-yellow-400" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold flex items-center justify-center">{unreadCount}</span>
            )}
          </button>
          <button
            onClick={() => setModal('add')}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 hover:brightness-110 text-white font-semibold rounded-xl shadow-lg shadow-green-500/20 text-sm transition-all"
          >
            <Plus size={16} /> Add Gym
          </button>
        </div>
      </header>

      {/* Nav Tabs */}
      <div className="relative z-10 flex gap-1 px-8 pt-5 border-b border-white/5">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'companies', label: 'Manage Gyms', icon: Building2 },
          { id: 'notifications', label: `Notifications ${unreadCount > 0 ? `(${unreadCount})` : ''}`, icon: Bell },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setView(tab.id)}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-t-xl transition-all border-b-2 ${view === tab.id ? 'text-white border-green-500 bg-white/5' : 'text-gray-500 border-transparent hover:text-white hover:bg-white/3'}`}
          >
            <tab.icon size={15} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <main className="relative z-10 flex-1 p-8 overflow-y-auto">

        {/* ── OVERVIEW TAB ── */}
        {view === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              {[
                { label: 'Total Gyms', value: companies.length, icon: Building2, color: 'from-blue-500/20 to-cyan-500/5', iconColor: 'text-blue-400' },
                { label: 'Active Gyms', value: activeCount, icon: CheckCircle, color: 'from-green-500/20 to-emerald-500/5', iconColor: 'text-green-400' },
                { label: 'Total Members', value: totalMembers.toLocaleString(), icon: Users, color: 'from-purple-500/20 to-fuchsia-500/5', iconColor: 'text-purple-400' },
                { label: 'Total Revenue', value: `₹${(totalRevenue / 1000).toFixed(0)}K`, icon: CreditCard, color: 'from-amber-500/20 to-yellow-500/5', iconColor: 'text-amber-400' },
              ].map((s, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className={`bg-gradient-to-br ${s.color} border border-white/8 rounded-3xl p-6 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className="absolute -top-8 -right-8 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:bg-white/10 transition-colors" />
                  <div className="relative z-10">
                    <div className="p-3 bg-gray-900/50 rounded-xl border border-white/5 w-fit mb-4">
                      <s.icon size={22} className={s.iconColor} />
                    </div>
                    <p className="text-gray-400 text-sm mb-1">{s.label}</p>
                    <p className="text-3xl font-extrabold text-white">{s.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Alert Banner */}
            {(expiredCount > 0 || expiringCount > 0) && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-5 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center gap-4">
                <div className="p-2 bg-amber-500/20 rounded-xl flex-shrink-0">
                  <AlertTriangle size={20} className="text-amber-400" />
                </div>
                <div>
                  <p className="font-semibold text-amber-400">Subscription Alerts</p>
                  <p className="text-sm text-amber-300/70 mt-0.5">
                    {expiredCount > 0 && `${expiredCount} gym(s) have expired subscriptions. `}
                    {expiringCount > 0 && `${expiringCount} gym(s) expiring within 14 days.`}
                  </p>
                </div>
                <button onClick={() => setView('companies')} className="ml-auto text-amber-400 text-sm font-semibold hover:text-amber-300 transition-colors whitespace-nowrap">
                  Manage →
                </button>
              </motion.div>
            )}

            {/* Company Summary Table */}
            <div className="glass-panel rounded-3xl border border-white/5 overflow-hidden">
              <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">All Gyms Overview</h2>
                <button onClick={() => setView('companies')} className="text-sm text-green-400 hover:text-green-300 transition-colors">Manage All →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/5 text-gray-400 text-xs uppercase tracking-wider">
                      <th className="px-6 py-4">Gym</th>
                      <th className="px-6 py-4">Location</th>
                      <th className="px-6 py-4">Members</th>
                      <th className="px-6 py-4">Plan</th>
                      <th className="px-6 py-4">Expires</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {companies.slice(0, 5).map((c, i) => (
                      <motion.tr key={c.id}
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                        className="border-b border-white/5 hover:bg-white/3 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg border border-white/10" style={{ background: `${c.primaryColor}20` }}>{c.logo}</div>
                            <div>
                              <p className="font-semibold text-white text-sm">{c.name}</p>
                              <p className="text-xs text-gray-500">{c.slug}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-400">
                          <div className="flex items-center gap-1"><MapPin size={12} />{c.city}</div>
                        </td>
                        <td className="px-6 py-4 text-sm text-white font-medium">{c.stats?.members || 0}</td>
                        <td className="px-6 py-4 text-sm text-gray-400">{c.subscription?.plan}</td>
                        <td className="px-6 py-4 text-sm text-gray-400">
                          {c.subscription?.expiryDate}
                          {daysLeft(c.subscription?.expiryDate) >= 0 && (
                            <span className={`ml-2 text-[10px] font-bold ${daysLeft(c.subscription?.expiryDate) <= 14 ? 'text-amber-400' : 'text-gray-500'}`}>
                              ({daysLeft(c.subscription?.expiryDate)}d)
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4"><SubBadge status={c.subStatus} /></td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── COMPANIES TAB ── */}
        {view === 'companies' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Search */}
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search gyms..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-green-500/40" />
              </div>
            </div>

            <div className="space-y-4">
              {filtered.map((company, idx) => {
                const days = daysLeft(company.subscription?.expiryDate);
                return (
                  <motion.div key={company.id}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
                    className="glass-panel border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      {/* Left */}
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl border border-white/10 flex-shrink-0"
                          style={{ background: `${company.primaryColor}20` }}>
                          {company.logo}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-white">{company.name}</h3>
                            <SubBadge status={company.subStatus} />
                          </div>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span className="flex items-center gap-1"><MapPin size={10} />{company.city}</span>
                            <span className="flex items-center gap-1"><Users size={10} />{company.stats?.members || 0} members</span>
                            <span className="flex items-center gap-1"><CreditCard size={10} />{company.subscription?.plan}</span>
                          </div>
                        </div>
                      </div>

                      {/* Subscription info */}
                      <div className="text-right text-xs text-gray-400">
                        <div className="flex items-center gap-1.5 mb-0.5 justify-end">
                          <Calendar size={11} />
                          <span>Expires: {company.subscription?.expiryDate}</span>
                        </div>
                        <span className={`font-semibold ${days < 0 ? 'text-red-400' : days <= 14 ? 'text-amber-400' : 'text-gray-500'}`}>
                          {days < 0 ? `Expired ${Math.abs(days)}d ago` : `${days} days left`}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <button onClick={() => { setSelectedCompany(company); setModal('renew'); }}
                          className="flex items-center gap-1.5 px-3 py-2 bg-green-500/15 text-green-400 border border-green-500/25 hover:bg-green-500/25 rounded-xl text-xs font-semibold transition-all">
                          <RefreshCw size={12} /> Renew
                        </button>
                        <button onClick={() => { setSelectedCompany(company); setModal('edit'); }}
                          className="p-2 bg-blue-500/15 text-blue-400 hover:bg-blue-500/25 rounded-xl transition-colors">
                          <Edit size={15} />
                        </button>
                        <button onClick={() => toggleCompanyStatus(company.id)}
                          className={`p-2 rounded-xl transition-colors ${company.status === 'active' ? 'bg-amber-500/15 text-amber-400 hover:bg-amber-500/25' : 'bg-green-500/15 text-green-400 hover:bg-green-500/25'}`}>
                          {company.status === 'active' ? <Lock size={15} /> : <Eye size={15} />}
                        </button>
                        <button onClick={() => { setSelectedCompany(company); setModal('delete'); }}
                          className="p-2 bg-red-500/15 text-red-400 hover:bg-red-500/25 rounded-xl transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ── NOTIFICATIONS TAB ── */}
        {view === 'notifications' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Notification History</h2>
              <button onClick={() => setModal('notif')}
                className="flex items-center gap-2 px-4 py-2.5 bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/30 rounded-xl text-sm font-semibold transition-all">
                <Send size={14} /> New Notification
              </button>
            </div>
            <div className="space-y-3">
              {notifications.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                  <Bell size={48} className="mx-auto mb-3 opacity-20" />
                  <p>No notifications sent yet.</p>
                </div>
              ) : notifications.map((n, i) => {
                const comp = companies.find(c => c.id === n.companyId);
                const typeColor = { info: 'text-blue-400 bg-blue-400/15 border-blue-400/25', warning: 'text-amber-400 bg-amber-400/15 border-amber-400/25', success: 'text-green-400 bg-green-400/15 border-green-400/25' };
                return (
                  <motion.div key={n.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                    className={`p-4 glass-panel border border-white/5 rounded-2xl flex items-start gap-4 ${!n.isRead ? 'border-l-2 border-l-yellow-500' : ''}`}>
                    <div className={`p-2 rounded-xl border flex-shrink-0 ${typeColor[n.type] || typeColor.info}`}>
                      <Bell size={14} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-white text-sm">{comp?.name || 'All Gyms'}</p>
                      <p className="text-gray-400 text-sm mt-0.5">{n.message}</p>
                      <p className="text-xs text-gray-600 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                    </div>
                    {!n.isRead && (
                      <span className="w-2 h-2 rounded-full bg-yellow-400 flex-shrink-0 mt-1.5" />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </main>

      {/* ── Modals ── */}
      <AnimatePresence>
        {(modal === 'add' || modal === 'edit') && (
          <CompanyModal
            company={modal === 'edit' ? selectedCompany : null}
            plans={plans}
            onSave={handleSaveCompany}
            onClose={() => { setModal(null); setSelectedCompany(null); }}
          />
        )}
        {modal === 'delete' && selectedCompany && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0a0f1c] border border-red-500/20 rounded-3xl p-8 w-full max-w-sm shadow-2xl text-center">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={28} className="text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Delete Gym?</h3>
              <p className="text-gray-400 text-sm mb-6">Remove <span className="text-white font-semibold">{selectedCompany.name}</span> permanently? This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => { setModal(null); setSelectedCompany(null); }}
                  className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 text-sm">Cancel</button>
                <button onClick={handleDelete}
                  className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold text-sm">Yes, Delete</button>
              </div>
            </motion.div>
          </div>
        )}
        {modal === 'renew' && selectedCompany && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0a0f1c] border border-green-500/20 rounded-3xl p-8 w-full max-w-sm shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-green-500/20 rounded-xl"><RefreshCw size={20} className="text-green-400" /></div>
                <div>
                  <h3 className="text-xl font-bold text-white">Renew Subscription</h3>
                  <p className="text-xs text-gray-500">{selectedCompany.name}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-400 mb-1 block">Plan</label>
                  <select value={renewForm.plan} onChange={e => setRenewForm(f => ({ ...f, plan: e.target.value }))}
                    className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none">
                    {plans.map(p => <option key={p.id} value={p.name}>{p.name} – ₹{p.price.toLocaleString()}/mo</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 mb-1 block">Duration (months)</label>
                  <div className="flex gap-2">
                    {[1, 3, 6, 12].map(m => (
                      <button key={m} onClick={() => setRenewForm(f => ({ ...f, months: m }))}
                        className={`flex-1 py-2 rounded-xl text-sm font-bold border transition-all ${renewForm.months === m ? 'border-green-500 bg-green-500/20 text-green-400' : 'border-white/10 bg-white/5 text-gray-400'}`}>
                        {m}m
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                  <p className="text-sm text-green-400 font-semibold">Total: ₹{((plans.find(p => p.name === renewForm.plan)?.price || 1999) * renewForm.months).toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-0.5">New expiry: {new Date(Date.now() + renewForm.months * 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => { setModal(null); setSelectedCompany(null); }}
                  className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 text-sm">Cancel</button>
                <button onClick={handleRenew}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-sm">Renew Now</button>
              </div>
            </motion.div>
          </div>
        )}
        {modal === 'notif' && (
          <NotifModal companies={companies} onSend={handleSendNotif} onClose={() => setModal(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default SuperAdminDashboard;
