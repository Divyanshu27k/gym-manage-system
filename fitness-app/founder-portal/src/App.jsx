import React, { useState, useEffect } from 'react';
import { 
  Building2, Users, LayoutDashboard, CreditCard, 
  Settings, AlertCircle, Plus, Search, Filter, 
  TrendingUp, Activity, BarChart3, Lock, Unlock, 
  Trash2, Edit, ChevronRight, Bell, Globe,
  Briefcase, CheckCircle2, Mail, Save, ToggleRight, 
  RefreshCcw, Sparkles, PartyPopper
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

// ── Mock Data ──────────────────────────────────────────────────────────────

const REVENUE_DATA = [
  { name: 'Jan', rev: 400000 }, { name: 'Feb', rev: 520000 },
  { name: 'Mar', rev: 480000 }, { name: 'Apr', rev: 610000 },
  { name: 'May', rev: 750000 }, { name: 'Jun', rev: 840000 },
];

const CITY_REVENUE = [
  { name: 'Mumbai', value: 450000 }, { name: 'Rajkot', value: 320000 },
  { name: 'Delhi', value: 280000 }, { name: 'Pune', value: 210000 },
];

// ── Components ──────────────────────────────────────────────────────────────

const SidebarItem = ({ icon: Icon, label, active, onClick, color }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 font-medium text-sm mb-1"
    style={active ? { color: color, borderColor: `${color}44`, backgroundColor: `${color}15`, border: '1px solid' } : { color: '#9ca3af' }}
  >
    <Icon size={18} />
    <span>{label}</span>
  </button>
);

export default function FounderDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [brand, setBrand] = useState({
    name: 'Flex Fit Gym',
    primaryColor: '#10b981',
    isDark: true
  });
  const [showToast, setShowToast] = useState(false);
  
  const [gyms, setGyms] = useState([
    { id: 1, name: 'XYZ Fit Gym', location: 'Rajkot', owner: 'Rohan Shah', plan: 'Enterprise', status: 'Active', revenue: '₹4.2L' },
    { id: 2, name: 'ABC Fitness', location: 'Delhi', owner: 'Amit Kumar', plan: 'Professional', status: 'Active', revenue: '₹2.8L' },
    { id: 3, name: 'PowerHouse', location: 'Mumbai', owner: 'Sita Ram', plan: 'Starter', status: 'Blocked', revenue: '₹1.1L' },
  ]);

  const [plans, setPlans] = useState([
    { id: 1, name: 'Starter', price: '₹4,999', gyms: 12, color: '#06b6d4', features: ['100 Members', 'Staff Mgmt'] },
    { id: 2, name: 'Professional', price: '₹14,999', gyms: 8, color: '#10b981', features: ['Unlimited Members', 'Analytics'] },
    { id: 3, name: 'Enterprise', price: 'Custom', gyms: 4, color: '#8b5cf6', features: ['Multi-Branch', 'White-label'] },
  ]);

  const handleSaveSettings = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="flex min-h-screen bg-[#050505] text-white overflow-hidden transition-colors duration-500">
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div initial={{y:-50, opacity:0}} animate={{y:20, opacity:1}} exit={{y:-50, opacity:0}} className="fixed top-0 left-1/2 -translate-x-1/2 z-[100] bg-[#0a0a0a] border border-white/10 px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl">
             <div className="p-1 bg-emerald-500 rounded-full"><CheckCircle2 size={14} className="text-black"/></div>
             <span className="text-sm font-bold">Settings Updated Successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-[#080808] p-6 flex flex-col hidden lg:flex relative z-50">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="p-2 rounded-xl shadow-lg" style={{ backgroundColor: brand.primaryColor }}>
            <Sparkles className="text-black" size={24} />
          </div>
          <div>
            <h1 className="font-black text-xl tracking-tighter italic">{brand.name.split(' ')[0]}<span style={{ color: brand.primaryColor }}>.</span></h1>
            <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest leading-none text-left">Founder Panel</p>
          </div>
        </div>

        <nav className="flex-1">
          <SidebarItem icon={LayoutDashboard} label="Global Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} color={brand.primaryColor} />
          <SidebarItem icon={Building2} label="Manage Gyms" active={activeTab === 'Gyms'} onClick={() => setActiveTab('Gyms')} color={brand.primaryColor} />
          <SidebarItem icon={CreditCard} label="Subscription Plans" active={activeTab === 'Plans'} onClick={() => setActiveTab('Plans')} color={brand.primaryColor} />
          <SidebarItem icon={BarChart3} label="Revenue Reports" active={activeTab === 'Reports'} onClick={() => setActiveTab('Reports')} color={brand.primaryColor} />
          <SidebarItem icon={Bell} label="Global Alerts" active={activeTab === 'Alerts'} onClick={() => setActiveTab('Alerts')} color={brand.primaryColor} />
          <SidebarItem icon={Settings} label="System Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} color={brand.primaryColor} />
        </nav>

        <div className="mt-auto p-4 rounded-3xl bg-white/3 border border-white/5 mx-2">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full" style={{ backgroundColor: brand.primaryColor }} />
             <div className="text-xs text-left">
                <p className="font-bold">Super Admin</p>
                <p className="text-[10px] text-gray-600">founder@flexpro.com</p>
             </div>
          </div>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-8 relative">
        <header className="mb-12">
          <h2 className="text-3xl font-black">{activeTab === 'Reports' ? 'Revenue Reports' : activeTab === 'Gyms' ? 'Manage Gyms' : activeTab === 'Alerts' ? 'Global Alerts' : activeTab === 'Plans' ? 'Subscription Plans' : activeTab === 'Settings' ? 'System Settings' : 'Overview'}</h2>
          <p className="text-gray-500 text-sm mt-1">Founders console for <span className="font-bold text-gray-400">{brand.name}</span></p>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'Overview' && (
            <motion.div key="overview" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[ {l:'Total Revenue', v:'₹14.2L', i:CreditCard}, {l:'Active Gyms', v:'24', i:Building2}, {l:'Members', v:'12,840', i:Users}, {l:'SaaS Growth', v:'18.4%', i:TrendingUp} ].map((s, i) => (
                  <div key={i} className="bg-white/3 border border-white/5 p-6 rounded-[32px] hover:border-white/10 transition-all">
                    <div className="p-2 w-fit rounded-xl bg-white/5 mb-4" style={{ color: brand.primaryColor }}><s.i size={20}/></div>
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">{s.label}</p>
                    <h3 className="text-2xl font-black mt-1 leading-none">{s.v}</h3>
                  </div>
                ))}
              </div>
              <div className="bg-[#080808] border border-white/5 p-8 rounded-[40px] h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={REVENUE_DATA}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={brand.primaryColor} stopOpacity={0.3}/><stop offset="95%" stopColor={brand.primaryColor} stopOpacity={0}/></linearGradient></defs>
                    <CartesianGrid stroke="#ffffff05" vertical={false} /><XAxis dataKey="name" fontSize={12} stopColor="#555" axisLine={false} tickLine={false} /><YAxis fontSize={12} stopColor="#555" axisLine={false} tickLine={false} /><Tooltip /><Area type="monotone" dataKey="rev" stroke={brand.primaryColor} strokeWidth={4} fill="url(#g)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {activeTab === 'Gyms' && (
            <motion.div key="gyms" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="bg-[#080808] border border-white/5 rounded-[40px] overflow-hidden">
               <table className="w-full text-left font-medium">
                  <thead className="text-[10px] text-gray-500 uppercase tracking-widest border-b border-white/5">
                    <tr><th className="px-8 py-6">Gym Identity</th><th className="px-8 py-6">Owner</th><th className="px-8 py-6">Plan</th><th className="px-8 py-6 text-right">Revenue</th></tr>
                  </thead>
                  <tbody>
                    {gyms.map(g => (
                      <tr key={g.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                        <td className="px-8 py-5 flex items-center gap-3">
                           <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">🏢</div>
                           <div><p className="font-black text-sm">{g.name}</p><p className="text-[10px] text-gray-500 uppercase tracking-tighter">{g.location}</p></div>
                        </td>
                        <td className="px-8 py-5 text-xs font-bold text-gray-400">{g.owner}</td>
                        <td className="px-8 py-5"><span className="px-3 py-1 bg-white/5 text-[10px] font-black uppercase rounded-lg border border-white/10" style={{ color: brand.primaryColor, borderColor: brand.primaryColor + '44' }}>{g.plan}</span></td>
                        <td className="px-8 py-5 text-right font-black text-emerald-400">{g.revenue}</td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </motion.div>
          )}

          {activeTab === 'Plans' && (
            <motion.div key="plans" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((p) => (
                <div key={p.id} className="glass p-8 rounded-[40px] border border-white/5 flex flex-col hover:border-white/10 transition-all group overflow-hidden relative">
                   <h3 className="text-2xl font-black mb-1" style={{ color: p.color }}>{p.name}</h3>
                   <div className="flex items-baseline gap-1 mb-8"><span className="text-3xl font-black">{p.price}</span><span className="text-gray-500 text-xs font-black">/mo</span></div>
                   <div className="space-y-4 mb-10 flex-1">
                      {p.features.map((f, i) => <div key={i} className="flex items-center gap-3 text-xs text-gray-500"><CheckCircle2 size={14} style={{ color: p.color }} /> {f}</div>)}
                   </div>
                   <div className="flex justify-between items-center py-3 px-4 bg-white/3 rounded-xl border border-white/5">
                      <span className="text-[10px] uppercase font-black text-gray-500">Active Gyms</span>
                      <span className="font-black">{p.gyms}</span>
                   </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'Reports' && (
            <motion.div key="reports" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="space-y-8">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass p-8 rounded-[40px] border border-white/5 h-[400px]">
                     <h4 className="font-black text-lg mb-8">Regional Revenue</h4>
                     <ResponsiveContainer width="100%" height="90%">
                        <BarChart data={CITY_REVENUE} layout="vertical">
                           <XAxis type="number" hide /><YAxis type="category" dataKey="name" fontSize={11} axisLine={false} tickLine={false} width={70} />
                           <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={25}><Cell fill={brand.primaryColor}/><Cell fill="#3b82f6"/><Cell fill="#8b5cf6"/><Cell fill="#f59e0b"/></Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  </div>
                  <div className="glass p-8 rounded-[40px] border border-white/5">
                     <h4 className="font-black text-lg mb-8">Quick Global Audit</h4>
                     <div className="space-y-6">
                        {[ {l:'Avg. SaaS License', v:'₹12,420'}, {l:'Total Churn', v:'0.8%'}, {l:'Platform Utilization', v:'94%'} ].map((s,i) => (
                           <div key={i} className="flex justify-between items-center bg-white/3 p-5 rounded-2xl border border-white/5">
                              <span className="text-xs font-bold text-gray-500">{s.l}</span>
                              <span className="font-black" style={{ color:brand.primaryColor }}>{s.v}</span>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'Alerts' && (
            <motion.div key="alerts" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="flex flex-col md:flex-row gap-6">
               <div className="flex-1 glass p-8 rounded-[40px] border border-white/5">
                  <h4 className="font-black text-lg mb-6 flex items-center gap-2"><Bell size={20} style={{ color: brand.primaryColor }} /> Send Platform Alert</h4>
                  <div className="space-y-6 text-left">
                     <div><label className="text-[10px] text-gray-600 font-bold uppercase mb-2 block">Alert Title</label><input type="text" placeholder="Global System Update..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/30 transition-all font-medium" /></div>
                     <div><label className="text-[10px] text-gray-600 font-bold uppercase mb-2 block">Message Body</label><textarea rows="4" placeholder="Description of the change..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/30 transition-all font-medium resize-none"></textarea></div>
                     <button className="px-10 py-4 rounded-2xl text-black font-black uppercase text-xs" style={{ backgroundColor: brand.primaryColor }}>Broadcast to all Gyms</button>
                  </div>
               </div>
               <div className="w-full md:w-80 glass p-8 rounded-[40px] border border-white/5 h-fit text-left">
                  <h4 className="font-black text-[10px] uppercase text-gray-600 mb-6 tracking-widest">Recent Broadcasts</h4>
                  <div className="space-y-4">
                     {[ {t:'Summer Promo Active', d:'2 days ago'}, {t:'Network Maint.', d:'1 week ago'} ].map((a,i) => (
                        <div key={i} className="p-4 rounded-xl bg-white/3 border border-white/5"><p className="text-xs font-bold mb-1">{a.t}</p><p className="text-[9px] text-gray-600 font-black uppercase">{a.d}</p></div>
                     ))}
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'Settings' && (
            <motion.div key="settings" initial={{opacity:0, scale:0.98}} animate={{opacity:1, scale:1}} className="max-w-4xl space-y-6 text-left">
               <div className="glass p-8 rounded-[40px] border border-white/5 grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                     <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-4 flex items-center gap-2" style={{ color: brand.primaryColor }}><Globe size={14}/> Platform Branding</h4>
                     <div className="space-y-4">
                        <div><label className="text-[10px] font-black uppercase tracking-widest block mb-2 text-gray-600 px-1">SaaS Name</label><input type="text" value={brand.name} onChange={(e) => setBrand({...brand, name: e.target.value})} className="w-full bg-white/3 border border-white/5 rounded-2xl px-6 py-4 outline-none focus:border-white/20 transition-all font-medium" /></div>
                        <div className="flex gap-4">
                           <div className="flex-1"><label className="text-[10px] font-black uppercase tracking-widest block mb-2 text-gray-600 px-1">Primary Color</label><input type="color" value={brand.primaryColor} onChange={(e) => setBrand({...brand, primaryColor: e.target.value})} className="w-full h-14 bg-white/3 border border-white/5 rounded-2xl px-2 py-1 cursor-pointer" /></div>
                           <div className="flex-1"><label className="text-[10px] font-black uppercase tracking-widest block mb-2 text-gray-600">Theme</label><button onClick={() => setBrand({...brand, isDark: !brand.isDark})} className="w-full h-14 rounded-2xl flex items-center justify-center gap-2 font-black text-xs transition-all" style={{ backgroundColor: brand.primaryColor, color: '#000' }}><ToggleRight size={20} /> ON</button></div>
                        </div>
                     </div>
                  </div>
                  <div className="space-y-6">
                     <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-4 flex items-center gap-2 text-purple-400"><Lock size={14}/> Security Keys</h4>
                     <p className="text-xs text-gray-500 bg-white/3 p-5 rounded-2xl border border-white/5">Master Secret API Key: <span className="font-mono text-gray-400 break-all block mt-2">FITPRO_MASTER_SEC_KEY_VAL_001</span></p>
                     <button className="flex items-center gap-2 text-[10px] font-black uppercase text-emerald-400 underline tracking-widest"><RefreshCcw size={12}/> Regenerate Master Key</button>
                  </div>
               </div>
               <div className="flex justify-end pt-4"><button onClick={handleSaveSettings} className="flex items-center gap-3 px-12 py-5 rounded-[24px] text-black font-black uppercase text-xs shadow-2xl transition-all hover:scale-105 active:scale-95" style={{ backgroundColor: brand.primaryColor, boxShadow: `0 20px 40px -10px ${brand.primaryColor}44` }}><Save size={18} /> Save All Changes</button></div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
