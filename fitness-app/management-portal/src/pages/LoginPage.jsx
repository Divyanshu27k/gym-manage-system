import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Eye, EyeOff, Lock, User, AlertCircle, ArrowLeft, Building2, MapPin, Shield, Crown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage = ({ company, onBack }) => {
  const { login, loginError, setLoginError } = useAuth();
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError('');
    
    // Simulate API delay
    await new Promise(r => setTimeout(r, 800));
    
    const success = login(form.username, form.password, company?.id);
    if (!success) {
      setLoginError('Invalid credentials. Please try again.');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#060b14] flex items-center justify-center relative overflow-hidden px-4">
      {/* Background Orbs */}
      <div className="absolute top-[-120px] left-[-120px] w-[500px] h-[500px] rounded-full blur-[130px] animate-pulse"
        style={{ background: `${company?.primaryColor || '#22c55e'}15` }} />
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.1) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Back Button */}
        {onBack && (
          <button onClick={() => { onBack(); setLoginError(''); }}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6 text-sm font-medium">
            <ArrowLeft size={16} /> Back to Gym Selection
          </button>
        )}

        {/* Card */}
        <div className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-[0_25px_60px_rgba(0,0,0,0.6)]">

          {/* Logo / Company branding */}
          <div className="flex flex-col items-center mb-8">
            <motion.div
              initial={{ rotate: -10, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="p-4 rounded-2xl shadow-2xl mb-4 text-4xl w-20 h-20 flex items-center justify-center border border-white/10"
              style={{ background: `${company?.primaryColor || '#22c55e'}25`, boxShadow: `0 0 30px ${company?.primaryColor || '#22c55e'}30` }}
            >
              {company?.logo || '🏋'}
            </motion.div>

            <h1 className="text-2xl font-extrabold text-white tracking-tight text-center">
              {company?.name || 'FitPro Suite'}
            </h1>
            {company?.city && (
              <div className="flex items-center gap-1.5 text-gray-400 text-sm mt-1">
                <MapPin size={13} />
                <span>{company.city}</span>
              </div>
            )}
            <p className="text-gray-500 text-sm mt-2">
              Sign in to access your gym dashboard
            </p>
          </div>

          {/* Error Alert */}
          <AnimatePresence>
            {loginError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="mb-5 p-3 bg-red-500/15 border border-red-500/30 rounded-xl flex items-center gap-3 text-red-400 text-sm"
              >
                <AlertCircle size={16} />
                {loginError}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Username</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text" required value={form.username}
                  onChange={e => setForm({ ...form, username: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all"
                  placeholder="Enter your username"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'} required value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-12 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all"
                  placeholder="Enter your password"
                />
                <button type="button" onClick={() => setShowPassword(p => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <motion.button
              type="submit" disabled={isLoading}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="w-full py-4 text-white font-bold rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-base shadow-lg"
              style={{
                background: `linear-gradient(to right, ${company?.primaryColor || '#22c55e'}, ${company?.primaryColor || '#22c55e'}cc)`,
                boxShadow: `0 0 25px ${company?.primaryColor || '#22c55e'}40`
              }}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : '🔐 Sign In'}
            </motion.button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-6 p-4 rounded-xl border"
            style={{
              background: `${company?.primaryColor || '#22c55e'}10`,
              borderColor: `${company?.primaryColor || '#22c55e'}25`,
            }}>
            <p className="text-xs font-semibold mb-1"
              style={{ color: company?.primaryColor || '#22c55e' }}>
              Demo Credentials
            </p>
            <p className="text-xs text-gray-400">Username: <span className="text-white font-mono">admin</span></p>
            <p className="text-xs text-gray-400">Password: <span className="text-white font-mono">admin123</span></p>
          </div>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          © 2026 FitPro Suite · Secure Gym Portal
        </p>
      </motion.div>
    </div>
  );

};

export default LoginPage;
