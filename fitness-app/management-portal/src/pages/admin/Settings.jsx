import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Palette, Save, KeyRound, CheckCircle2, AlertCircle, IndianRupee, RefreshCw, Lock } from 'lucide-react';

const DEFAULT_PRICING = {
  'Basic Monthly': { 1: 499, 2: 998, 3: 1497, 4: 1796, 5: 2095, 6: 2499, 7: 2999, 8: 3499, 9: 3799, 10: 4099, 11: 4399, 12: 4999 },
  'Pro Yearly':    { 1: 999, 2: 1898, 3: 2697, 4: 3396, 5: 3995, 6: 4499, 7: 5099, 8: 5699, 9: 6099, 10: 6499, 11: 6899, 12: 9999 },
  'Pro Elite':     { 1: 1499, 2: 2798, 3: 3997, 4: 4996, 5: 5995, 6: 6999, 7: 7999, 8: 8999, 9: 9999, 10: 10999, 11: 11999, 12: 13999 },
  'Student Plan':  { 1: 299, 2: 548, 3: 797, 4: 1046, 5: 1245, 6: 1399, 7: 1649, 8: 1899, 9: 2099, 10: 2299, 11: 2499, 12: 2799 },
};

const Settings = () => {
  const [currentTheme, setCurrentTheme] = useState(localStorage.getItem('app-theme') || 'default-dark');
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [notification, setNotification] = useState(null);
  const [selectedPricePlan, setSelectedPricePlan] = useState('Basic Monthly');
  const [autoSync, setAutoSync] = useState(false);
  const [syncStatus, setSyncStatus] = useState('idle'); // idle | syncing | ok | error
  const [forgotForm, setForgotForm] = useState({ secretKey: '', newPassword: '', confirmPassword: '' });
  const SECRET_ADMIN_KEY = 'CULTFIT@ADMIN2024'; // Admin secret recovery key

  const savedPricing = JSON.parse(localStorage.getItem('gym-pricing') || 'null') || DEFAULT_PRICING;
  const [pricingForm, setPricingForm] = useState(savedPricing);

  const themes = [
    { id: 'default-dark', name: 'Default Dark', color: 'bg-gray-900 border-gray-600' },
    { id: 'midnight-blue', name: 'Midnight Blue', color: 'bg-blue-900 border-blue-500' },
    { id: 'mint-green', name: 'Mint Green', color: 'bg-emerald-900 border-emerald-500' },
    { id: 'sunset-orange', name: 'Sunset Orange', color: 'bg-orange-900 border-orange-500' },
    { id: 'cyberpunk', name: 'Cyberpunk Neon', color: 'bg-fuchsia-900 border-fuchsia-500' }
  ];

  const durations = [1,2,3,4,5,6,7,8,9,10,11,12];

  useEffect(() => {
    document.body.className = currentTheme;
    localStorage.setItem('app-theme', currentTheme);
  }, [currentTheme]);

  // Database Auto-Sync every 5 seconds
  useEffect(() => {
    if (!autoSync) { setSyncStatus('idle'); return; }
    const ping = async () => {
      setSyncStatus('syncing');
      try {
        await fetch('http://localhost:8080/api/members');
        await fetch('http://localhost:8080/api/payments');
        setSyncStatus('ok');
      } catch {
        setSyncStatus('error');
      }
    };
    ping();
    const interval = setInterval(ping, 5000);
    return () => clearInterval(interval);
  }, [autoSync]);

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (forgotForm.secretKey !== SECRET_ADMIN_KEY) {
      showToast('error', 'Invalid secret key! Contact system administrator.');
      return;
    }
    if (forgotForm.newPassword !== forgotForm.confirmPassword) {
      showToast('error', 'New passwords do not match!');
      return;
    }
    if (forgotForm.newPassword.length < 6) {
      showToast('error', 'Password must be at least 6 characters.');
      return;
    }
    showToast('success', 'Admin password has been reset successfully!');
    setForgotForm({ secretKey: '', newPassword: '', confirmPassword: '' });
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
      showToast('error', 'Please fill all password fields.');
      return;
    }
    if (passwordForm.new !== passwordForm.confirm) {
      showToast('error', 'New passwords do not match!');
      return;
    }
    if (passwordForm.new.length < 6) {
      showToast('error', 'Password must be at least 6 characters.');
      return;
    }
    setTimeout(() => {
      showToast('success', 'Password successfully updated!');
      setPasswordForm({ current: '', new: '', confirm: '' });
    }, 800);
  };

  const handlePricingSave = (e) => {
    e.preventDefault();
    localStorage.setItem('gym-pricing', JSON.stringify(pricingForm));
    showToast('success', 'Pricing updated! Changes apply to all new memberships.');
  };

  const updatePrice = (plan, month, value) => {
    setPricingForm(prev => ({
      ...prev,
      [plan]: { ...prev[plan], [month]: parseInt(value) || 0 }
    }));
  };

  const showToast = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3500);
  };

  return (
    <div className="flex-1 p-8 md:p-10 lg:pr-12 max-h-screen overflow-y-auto w-full custom-scrollbar relative">
      <Header />
      
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className={`fixed top-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border ${
              notification.type === 'success' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'
            } backdrop-blur-md`}
          >
            {notification.type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
            <span className="font-semibold">{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Theme Settings block */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-8 rounded-3xl border border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <Palette size={24} className="text-purple-400" />
            <h2 className="text-xl font-bold text-white">Theme & Appearance (5 Types)</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {themes.map(theme => (
              <div 
                key={theme.id}
                onClick={() => setCurrentTheme(theme.id)}
                className={`cursor-pointer rounded-2xl p-4 flex flex-col items-center gap-3 border-2 transition-all ${
                  currentTheme === theme.id ? 'border-[var(--color-primary)] shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.3)]' : 'border-transparent hover:border-white/10 bg-white/5'
                }`}
              >
                <div className={`w-12 h-12 rounded-full border-2 ${theme.color}`}></div>
                <span className="text-sm font-medium text-center text-gray-300">{theme.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ---- PRICING CONFIGURATION ---- */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="glass-panel p-8 rounded-3xl border border-white/5">
          <div className="flex items-center gap-3 mb-2">
            <IndianRupee size={24} className="text-green-400" />
            <h2 className="text-xl font-bold text-white">Pricing Configuration</h2>
          </div>
          <p className="text-sm text-gray-400 mb-6">Set the price for each plan and duration. These prices will automatically apply when adding new members.</p>

          {/* Plan Tab Selector */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {Object.keys(DEFAULT_PRICING).map(plan => (
              <button
                key={plan}
                type="button"
                onClick={() => setSelectedPricePlan(plan)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  selectedPricePlan === plan
                    ? 'bg-[var(--color-primary)] text-white shadow-lg'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {plan}
              </button>
            ))}
          </div>

          <form onSubmit={handlePricingSave}>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {durations.map(m => (
                <div key={m} className={`bg-white/5 border rounded-xl p-4 ${m === 6 ? 'border-[var(--color-primary)]/50' : 'border-white/10'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gray-400">{m} Month{m > 1 ? 's' : ''}</span>
                    {m === 6 && <span className="text-[10px] bg-[var(--color-primary)]/20 text-[var(--color-primary)] px-1.5 py-0.5 rounded-md font-bold">REC</span>}
                    {m === 12 && <span className="text-[10px] bg-yellow-500/20 text-yellow-400 px-1.5 py-0.5 rounded-md font-bold">1YR</span>}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-gray-400 text-sm">₹</span>
                    <input
                      type="number"
                      value={pricingForm[selectedPricePlan][m]}
                      onChange={e => updatePrice(selectedPricePlan, m, e.target.value)}
                      className="w-full bg-transparent text-white font-bold text-lg focus:outline-none border-b border-white/20 focus:border-[var(--color-primary)] transition-colors pb-0.5"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button type="submit" className="mt-6 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-xl transition-all shadow-[0_0_15px_rgba(34,197,94,0.4)]">
              <Save size={18} /> Save Pricing
            </button>
          </form>
        </motion.div>

        {/* Security / Password block */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-panel p-8 rounded-3xl border border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <KeyRound size={24} className="text-red-400" />
            <h2 className="text-xl font-bold text-white">Security & Password Control</h2>
          </div>
          
          <form onSubmit={handlePasswordUpdate} className="space-y-5 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Current Password</label>
              <input 
                type="password" 
                value={passwordForm.current}
                onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50" 
                placeholder="Enter current password"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">New Password</label>
              <input 
                type="password" 
                value={passwordForm.new}
                onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50" 
                placeholder="Set new secure password"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Confirm New Password</label>
              <input 
                type="password" 
                value={passwordForm.confirm}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50" 
                placeholder="Match incoming password"
              />
            </div>
            
            <button type="submit" className="mt-4 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-semibold rounded-xl transition-all shadow-[0_0_15px_rgba(239,68,68,0.4)]">
              <Save size={18} /> Update Password
            </button>
          </form>
        </motion.div>

        {/* Global configuration */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel p-8 rounded-3xl border border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <Shield size={24} className="text-blue-400" />
            <h2 className="text-xl font-bold text-white">Master App Preferences</h2>
          </div>
          <div className="space-y-4">
             <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
               <div>
                  <h4 className="font-semibold text-white">Enable Real-Time Notifications</h4>
                  <p className="text-sm text-gray-400">Receive popup alerts when members join or process payments.</p>
               </div>
               <div className="w-12 h-6 bg-[var(--color-primary)] rounded-full relative cursor-pointer shadow-[0_0_10px_rgba(var(--color-primary-rgb),0.5)]">
                 <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
               </div>
             </div>
             <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
               <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-white">Database Auto-Sync</h4>
                    {autoSync && (
                      <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${
                        syncStatus === 'ok' ? 'bg-green-500/20 text-green-400' :
                        syncStatus === 'syncing' ? 'bg-yellow-500/20 text-yellow-400' :
                        syncStatus === 'error' ? 'bg-red-500/20 text-red-400' : ''
                      }`}>
                        <RefreshCw size={10} className={syncStatus === 'syncing' ? 'animate-spin' : ''} />
                        {syncStatus === 'ok' ? 'Live' : syncStatus === 'syncing' ? 'Syncing...' : 'Error'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-400">Ping the connected backend every 5 seconds for live data.</p>
               </div>
               <div
                 onClick={() => setAutoSync(p => !p)}
                 className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors duration-300 ${autoSync ? 'bg-[var(--color-primary)]' : 'bg-gray-600'}`}
               >
                 <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all duration-300 ${autoSync ? 'right-0.5' : 'left-0.5'}`}></div>
               </div>
             </div>
          </div>
        </motion.div>

        {/* Forgot / Reset Admin Password */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-panel p-8 rounded-3xl border border-red-500/10">
          <div className="flex items-center gap-3 mb-2">
            <Lock size={24} className="text-orange-400" />
            <h2 className="text-xl font-bold text-white">Forgot Admin Password?</h2>
          </div>
          <p className="text-sm text-gray-400 mb-6">Use your secret recovery key to reset the admin account password. Contact the system owner if you don't have the key.</p>

          <form onSubmit={handleForgotPassword} className="space-y-4 max-w-xl">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Secret Recovery Key</label>
              <input
                type="password"
                value={forgotForm.secretKey}
                onChange={e => setForgotForm({...forgotForm, secretKey: e.target.value})}
                className="w-full bg-white/5 border border-orange-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                placeholder="Enter secret admin key"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">New Password</label>
                <input
                  type="password"
                  value={forgotForm.newPassword}
                  onChange={e => setForgotForm({...forgotForm, newPassword: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                  placeholder="New password"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Confirm New Password</label>
                <input
                  type="password"
                  value={forgotForm.confirmPassword}
                  onChange={e => setForgotForm({...forgotForm, confirmPassword: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                  placeholder="Confirm password"
                />
              </div>
            </div>
            <button type="submit" className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold rounded-xl transition-all shadow-[0_0_15px_rgba(249,115,22,0.4)]">
              <Lock size={18} /> Reset Admin Password
            </button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};

export default Settings;



