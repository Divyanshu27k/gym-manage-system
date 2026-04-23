import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Search, MapPin, Users, ChevronRight, Building2, Zap, Shield, AlertTriangle } from 'lucide-react';
import { useCompany } from '../context/CompanyContext';

const StatusBadge = ({ status }) => {
  const cfg = {
    active:     { label: 'Active',     cls: 'bg-green-500/20 text-green-400 border-green-500/30' },
    expiring:   { label: 'Expiring',   cls: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
    expired:    { label: 'Expired',    cls: 'bg-red-500/20 text-red-400 border-red-500/30' },
    suspended:  { label: 'Suspended',  cls: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
    blocked:    { label: 'Blocked',    cls: 'bg-red-600/20 text-red-500 border-red-600/30' },
  };
  const c = cfg[status] || cfg.active;
  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${c.cls}`}>{c.label}</span>
  );
};

const CompanySelectPage = ({ onSelect }) => {
  const { companies } = useCompany();
  const [search, setSearch] = useState('');
  const [hovered, setHovered] = useState(null);

  const filtered = companies.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase()) ||
    c.slug.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (company) => {
    if (company.subStatus === 'blocked' || company.subStatus === 'suspended') return;
    onSelect(company);
  };

  const isSelectable = (c) => c.subStatus !== 'blocked' && c.subStatus !== 'suspended';

  return (
    <div className="min-h-screen bg-[#060b14] flex flex-col relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-[-200px] w-[700px] h-[700px] bg-green-500/8 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-blue-500/8 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[100px]" />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-green-400 to-emerald-600 rounded-xl shadow-lg shadow-green-500/30">
            <Activity size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white tracking-tight">FitPro <span className="text-green-400">Suite</span></h1>
            <p className="text-[11px] text-gray-500">Multi-Gym Management Platform</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Shield size={14} className="text-green-400" />
          <span>Secure · Multi-Tenant</span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 flex-1 flex flex-col items-center px-6 py-12">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs font-semibold mb-6">
            <Zap size={12} />
            Select Your Gym to Continue
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Choose Your <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">Fitness Hub</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            Select your gym below to access your personalised dashboard and management tools.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-xl mb-10"
        >
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by gym name or city..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/40 focus:border-green-500/30 transition-all text-sm"
            />
          </div>
        </motion.div>

        {/* Company Cards */}
        <div className="w-full max-w-4xl">
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-center py-20 text-gray-500"
              >
                <Building2 size={48} className="mx-auto mb-4 opacity-30" />
                <p className="font-semibold text-lg">No gyms found</p>
                <p className="text-sm mt-1">Try a different search term</p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((company, idx) => {
                  const selectable = isSelectable(company);
                  return (
                    <motion.div
                      key={company.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: idx * 0.07 }}
                      onMouseEnter={() => setHovered(company.id)}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => handleSelect(company)}
                      className={`group relative bg-white/[0.04] border rounded-3xl p-6 transition-all duration-300 overflow-hidden
                        ${selectable
                          ? 'border-white/10 hover:border-green-500/40 hover:bg-white/[0.07] cursor-pointer hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-500/10'
                          : 'border-white/5 opacity-60 cursor-not-allowed'
                        }`}
                    >
                      {/* Top glow on hover */}
                      <div className={`absolute top-0 left-0 right-0 h-px transition-opacity duration-300 ${hovered === company.id && selectable ? 'opacity-100' : 'opacity-0'}`}
                        style={{ background: `linear-gradient(90deg, transparent, ${company.primaryColor}, transparent)` }} />

                      {/* Blocked overlay */}
                      {!selectable && (
                        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/40 rounded-3xl backdrop-blur-sm">
                          <div className="flex items-center gap-2 bg-red-500/20 border border-red-500/30 px-4 py-2 rounded-full">
                            <AlertTriangle size={14} className="text-red-400" />
                            <span className="text-xs text-red-400 font-bold">Access Suspended</span>
                          </div>
                        </div>
                      )}

                      {/* Card Content */}
                      <div className="flex items-start justify-between mb-5">
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border border-white/10 shadow-lg flex-shrink-0"
                          style={{ background: `${company.primaryColor}20` }}
                        >
                          {company.logo}
                        </div>
                        <StatusBadge status={company.subStatus} />
                      </div>

                      <h3 className="text-lg font-bold text-white mb-1 group-hover:text-green-400 transition-colors">{company.name}</h3>
                      <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-4">
                        <MapPin size={13} className="text-gray-500 flex-shrink-0" />
                        <span>{company.city}</span>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-5">
                        <div className="flex items-center gap-1.5">
                          <Users size={11} />
                          <span>{company.stats?.members || 0} members</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-600" />
                          <span>{company.subscription?.plan}</span>
                        </div>
                      </div>

                      <div className={`flex items-center justify-between text-sm font-semibold transition-colors pt-4 border-t border-white/5 ${selectable ? 'text-gray-400 group-hover:text-green-400' : 'text-gray-600'}`}>
                        <span>Enter Dashboard</span>
                        <ChevronRight size={16} className={`transition-transform ${hovered === company.id && selectable ? 'translate-x-1' : ''}`} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-14 h-10" />

      </main>

      <footer className="relative z-10 text-center text-xs text-gray-600 pb-8">
        © 2026 FitPro Suite · Secure Multi-Gym Management Platform
      </footer>
    </div>
  );
};

export default CompanySelectPage;
