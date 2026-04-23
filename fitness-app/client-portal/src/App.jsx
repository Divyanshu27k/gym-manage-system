import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Dumbbell, Calendar, User, TrendingUp, ShoppingBag, 
  Home, Zap, ChevronRight, Activity, LogOut, 
  MapPin, Clock, Star, Search, Filter, X, 
  Utensils, CheckCircle2, Info, ChevronLeft, CreditCard,
  Plus, Shield, PartyPopper, Heart
} from 'lucide-react';

// ── Components ──────────────────────────────────────────────────────────────

const UserNavbar = () => (
  <nav className="fixed bottom-0 left-0 right-0 h-20 bg-black/80 backdrop-blur-xl border-t border-white/5 flex items-center justify-around px-4 z-50 md:top-0 md:bottom-auto md:h-16 md:px-20">
    <NavItem to="/" icon={Home} label="Home" />
    <NavItem to="/sessions" icon={Calendar} label="Book" />
    <NavItem to="/progress" icon={Activity} label="Stats" />
    <NavItem to="/shop" icon={ShoppingBag} label="Shop" />
    <NavItem to="/profile" icon={User} label="Profile" />
  </nav>
);

const NavItem = ({ to, icon: Icon, label }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => 
      `flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'text-brand scale-110' : 'text-gray-500 hover:text-white'}`
    }
  >
    <Icon size={22} />
    <span className="text-[9px] font-bold uppercase tracking-widest">{label}</span>
  </NavLink>
);

const Modal = ({ isOpen, onClose, title, children }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-6 bg-black/80 backdrop-blur-sm">
        <motion.div 
          initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
          className="bg-[#0a0a0a] border-t md:border border-white/10 rounded-t-[40px] md:rounded-[40px] w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        >
          <div className="p-6 flex justify-between items-center border-b border-white/5 sticky top-0 bg-[#0a0a0a] z-10">
            <h3 className="text-xl font-black">{title}</h3>
            <button onClick={onClose} className="p-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all"><X size={20} /></button>
          </div>
          <div className="p-6 overflow-y-auto flex-1">{children}</div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

// ── Pages ───────────────────────────────────────────────────────────────────

const Dashboard = ({ onOpenWorkout, onOpenDiet }) => (
  <div className="pb-24 pt-8 px-6 max-w-2xl mx-auto md:pt-24 min-h-screen">
    <header className="mb-10 text-left">
      <p className="text-gray-400 font-medium">Hello, Rahul! 👋</p>
      <h1 className="text-3xl font-black mt-1">Let's crush your <span className="gradient-text">goals</span> today.</h1>
    </header>

    <section className="glass rounded-[40px] p-6 mb-10 overflow-hidden relative border border-white/5 shadow-2xl">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 blur-3xl rounded-full" />
      <div className="flex justify-between items-center mb-8 relative z-10">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-brand/20 rounded-xl text-brand"><Zap size={18} fill="currentColor" /></div>
          <span className="font-bold text-xs uppercase tracking-widest text-brand">Daily Energy</span>
        </div>
        <span className="text-[10px] font-black uppercase text-gray-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">Streak: 5 Days</span>
      </div>
      <div className="flex items-end gap-3 h-28 mb-4 relative z-10">
        {[40, 60, 45, 90, 65, 80, 50].map((h, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-3">
            <motion.div initial={{ height: 0 }} animate={{ height: `${h}%` }} className={`w-full rounded-t-xl ${h > 70 ? 'bg-brand' : 'bg-white/10'}`} />
          </div>
        ))}
      </div>
    </section>

    <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Dumbbell size={20} className="text-brand" /> Quick Actions</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[ {n:'Yoga', i:'🧘', c:'bg-emerald-500/10'}, {n:'Strength', i:'🏋️', c:'bg-blue-500/10'}, {n:'Cardio', i:'🏃', c:'bg-orange-500/10'}, {n:'Dance', i:'💃', c:'bg-pink-500/10'} ].map((c, i) => (
          <div key={i} className={`p-5 rounded-3xl border border-white/5 flex flex-col gap-4 hover:border-brand/30 transition-all cursor-pointer group ${c.c}`}>
            <span className="text-3xl">{c.i}</span>
            <span className="font-extrabold text-[10px] uppercase tracking-widest text-gray-400 group-hover:text-white">{c.n}</span>
          </div>
        ))}
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
      <div className="glass p-6 rounded-[32px] border border-white/5 relative overflow-hidden group">
        <h3 className="font-bold text-lg mb-1">Today's Workout</h3>
        <p className="text-brand text-xs font-bold uppercase tracking-widest mb-4">Hypertrophy • Day 4</p>
        <ul className="space-y-2.5 text-sm mb-6 text-gray-500">
           <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brand" /> Flat Bench Press</li>
           <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gray-600" /> Incline Chest</li>
        </ul>
        <button onClick={onOpenWorkout} className="w-full py-4 bg-brand/10 text-brand text-xs font-black uppercase tracking-widest rounded-2xl border border-brand/20 hover:bg-brand/20 transition-all">View Full Plan</button>
      </div>

      <div className="glass p-6 rounded-[32px] border border-white/5 relative overflow-hidden group">
        <h3 className="font-bold text-lg mb-1">Meal Recommendation</h3>
        <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-4">High Protein • Lean Bulk</p>
        <ul className="space-y-2.5 text-sm mb-6 text-gray-500">
           <li className="flex items-center gap-2"><Info size={14} className="text-cyan-400" /> Breakfast: Eggs & Oats</li>
           <li className="flex items-center gap-2"><Info size={14} className="text-gray-600" /> Lunch: Chicken & Rice</li>
        </ul>
        <button onClick={onOpenDiet} className="w-full py-4 bg-cyan-500/10 text-cyan-400 text-xs font-black uppercase tracking-widest rounded-2xl border border-cyan-500/20 hover:bg-cyan-500/20 transition-all">View Diet Plan</button>
      </div>
    </div>
  </div>
);

const SessionsPage = ({ booked, onBook }) => {
  const [sessions, setSessions] = useState([
    { id: 1, title: 'Morning Yoga', time: '06:00 AM', trainer: 'Sarah K.', intensity: 'Medium', slots: 4 },
    { id: 2, title: 'Core Crusher', time: '08:30 AM', trainer: 'David J.', intensity: 'High', slots: 2 },
    { id: 3, title: 'Strength Base', time: '05:00 PM', trainer: 'Mike L.', intensity: 'Expert', slots: 0 },
    { id: 4, title: 'Zumba Fusion', time: '07:30 PM', trainer: 'Elena S.', intensity: 'Easy', slots: 10 },
  ]);

  return (
    <div className="pb-24 pt-24 px-6 max-w-2xl mx-auto min-h-screen">
      <h2 className="text-3xl font-black mb-8">Book a <span className="gradient-text">Class</span></h2>
      <div className="space-y-4">
        {sessions.map((s) => (
          <div key={s.id} className={`glass p-6 rounded-[32px] border transition-all ${s.slots > 0 ? 'border-white/5' : 'border-red-500/10 opacity-60'}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="text-xs text-gray-500">Led by <span className="text-gray-300 font-bold">{s.trainer}</span></p>
                <div className="flex gap-2 mt-2">
                   <span className="text-[9px] font-black uppercase bg-white/5 px-2 py-1 rounded">{s.intensity}</span>
                   <span className={`text-[9px] font-black uppercase px-2 py-1 rounded ${s.slots > 0 ? 'bg-brand/10 text-brand' : 'bg-red-500/10 text-red-500'}`}>
                    {s.slots > 0 ? `${s.slots} Slots Left` : 'Sold Out'}
                   </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-brand leading-none">{s.time}</p>
                {booked.includes(s.id) && <p className="text-[10px] text-brand font-bold uppercase mt-2">Booked ✅</p>}
              </div>
            </div>
            
            <button 
              disabled={s.slots === 0 || booked.includes(s.id)}
              onClick={() => onBook(s)}
              className={`w-full py-4 rounded-2xl text-xs font-black uppercase transition-all ${
                booked.includes(s.id) 
                  ? 'bg-transparent border border-brand text-brand' 
                  : (s.slots > 0 ? 'bg-brand text-black hover:scale-105 active:scale-95' : 'bg-white/5 text-gray-600')
              }`}
            >
              {booked.includes(s.id) ? 'Confirmed' : (s.slots > 0 ? 'Confirm Booking' : 'Full')}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const UserStats = () => (
  <div className="pb-24 pt-24 px-6 max-w-2xl mx-auto min-h-screen">
    <h2 className="text-3xl font-black mb-8">Fitness <span className="gradient-text">Progress</span></h2>
    <div className="grid grid-cols-2 gap-4 mb-10">
      <div className="glass p-6 rounded-[32px] border border-white/5 bg-brand/5">
        <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-2">Current BMI</p>
        <p className="text-4xl font-black text-brand">22.4</p>
        <div className="mt-3 inline-flex px-2 py-1 bg-emerald-500/20 text-emerald-400 text-[9px] font-black rounded-lg">Normal</div>
      </div>
      <div className="glass p-6 rounded-[32px] border border-white/5 text-right">
        <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-2">Target</p>
        <p className="text-4xl font-black text-white">72.0 <span className="text-xs text-gray-500">kg</span></p>
      </div>
    </div>
    <div className="glass p-6 rounded-[40px] border border-white/5 overflow-hidden h-40 flex items-end gap-2">
       {[20, 15, 10, 12, 8, 5, 18, 12].map((h, i) => (
          <div key={i} className="flex-1 bg-brand/40 rounded-t-lg" style={{ height: `${h * 4}%` }} />
       ))}
    </div>
  </div>
);

const ShopPage = () => {
  const items = [
    { name: 'Whey Protein', price: '₹2,499', img: '🍦', cat: 'Supplements' },
    { name: 'FitLife Shaker', price: '₹499', img: '🥤', cat: 'Accessories' },
    { name: 'Training Vest', price: '₹899', img: '🎽', cat: 'Apparel' },
    { name: 'BCAA 5000', price: '₹1,599', img: '💊', cat: 'Supplements' },
  ];
  return (
    <div className="pb-24 pt-24 px-6 max-w-2xl mx-auto min-h-screen">
      <h2 className="text-3xl font-black mb-8">FitLife <span className="gradient-text">Shop</span></h2>
      <div className="grid grid-cols-2 gap-4">
        {items.map((item, i) => (
          <div key={i} className="glass p-5 rounded-[32px] border border-white/5">
            <div className="aspect-square rounded-2xl bg-white/3 flex items-center justify-center text-4xl mb-4">{item.img}</div>
            <p className="text-[10px] uppercase font-black text-gray-600 mb-1">{item.cat}</p>
            <h3 className="font-bold text-sm mb-1">{item.name}</h3>
            <div className="flex justify-between items-center mt-3">
              <p className="text-brand font-black text-xs">{item.price}</p>
              <button className="p-2 bg-white/5 rounded-lg border border-white/10 hover:bg-brand hover:text-black transition-all"><Plus size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const UserProfile = ({ onLogout }) => (
  <div className="pb-24 pt-24 px-6 max-w-2xl mx-auto min-h-screen text-center">
    <div className="w-32 h-32 rounded-[40px] border-4 border-white/5 bg-white/5 p-1 mx-auto mb-8 relative">
       <img src="https://i.pravatar.cc/150?u=rahul" alt="User" className="w-full h-full rounded-[36px] object-cover" />
       <div className="absolute -bottom-2 -right-2 p-3 bg-brand rounded-2xl shadow-lg animate-bounce"><Star size={16} className="text-black" fill="currentColor" /></div>
    </div>
    <h2 className="text-3xl font-black mb-1">Rahul Sharma</h2>
    <p className="text-gray-500 font-bold uppercase text-[10px] mb-8 tracking-widest italic">Elite Pro Member • XYZ Fit Gym</p>
    <div className="space-y-3 text-left">
       {['Payment Methods', 'Activity Log', 'Privacy Settings'].map((item, i) => (
          <div key={i} className="flex justify-between items-center p-5 rounded-3xl bg-white/3 border border-white/5 cursor-pointer hover:bg-white/5">
             <span className="font-bold text-sm text-gray-300">{item}</span>
             <ChevronRight size={18} className="text-gray-600" />
          </div>
       ))}
    </div>
    <button onClick={onLogout} className="w-full py-4 mt-8 bg-red-500/10 border border-red-500/20 text-red-500 rounded-3xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2">
       <LogOut size={16} /> Logout
    </button>
  </div>
);

const UserAuth = ({ onLogin }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#020202] text-center">
      <div className="p-4 bg-brand rounded-3xl w-16 h-16 flex items-center justify-center mx-auto mb-8 shadow-lg shadow-brand/20 animate-pulse">
        <Zap size={32} className="text-black" fill="currentColor" />
      </div>
      <h1 className="text-4xl font-black mb-1">Fit<span className="gradient-text">Life</span></h1>
      <p className="text-gray-500 mb-10">Sign in to start your fitness journey</p>
      <button onClick={onLogin} className="w-full max-w-xs bg-brand py-4 rounded-2xl font-black text-black">Start Training</button>
    </div>
  );
};

// ── Main App ────────────────────────────────────────────────────────────────

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [bookedSessions, setBookedSessions] = useState([]);
  const [showSuccess, setShowSuccess] = useState(null);

  if (!isLoggedIn) return <UserAuth onLogin={() => setIsLoggedIn(true)} />;

  return (
    <Router>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-brand selection:text-black">
        <UserNavbar />
        <Routes>
          <Route path="/" element={<Dashboard onOpenWorkout={() => setActiveModal('workout')} onOpenDiet={() => setActiveModal('diet')} />} />
          <Route path="/sessions" element={<SessionsPage booked={bookedSessions} onBook={(s) => { setBookedSessions([...bookedSessions, s.id]); setShowSuccess(s); }} />} />
          <Route path="/progress" element={<UserStats />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/profile" element={<UserProfile onLogout={() => setIsLoggedIn(false)} />} />
        </Routes>

        <AnimatePresence>
          {showSuccess && (
            <motion.div initial={{ opacity:0, scale:0.5 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0, scale:0.5 }} onClick={() => setShowSuccess(null)} className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl">
               <div className="bg-white/5 border border-white/10 p-10 rounded-[48px] text-center max-w-sm">
                  <div className="w-20 h-20 bg-brand rounded-full mx-auto mb-6 flex items-center justify-center shadow-2xl shadow-brand/40 animate-bounce"><PartyPopper size={32} className="text-black" /></div>
                  <h2 className="text-3xl font-black mb-2 leading-none">Booked!</h2>
                  <p className="text-gray-400 text-sm mb-6">{showSuccess.title} confirmed. Let's go! 🔥</p>
                  <button className="w-full py-4 bg-brand rounded-2xl text-black font-black uppercase">Awesome</button>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Modal isOpen={activeModal === 'workout'} title="Workout Plan" onClose={() => setActiveModal(null)}>
           <div className="space-y-4">
              {[ { n: 'Flat Bench', s: '4', r: '12' }, { n: 'Dumbbell Press', s: '3', r: '15' } ].map((ex, i) => (
                <div key={i} className="flex justify-between items-center p-4 rounded-3xl bg-white/3 border border-white/5">
                   <div><p className="font-bold text-sm">{ex.n}</p><p className="text-[10px] text-gray-500 uppercase">{ex.s} Sets · {ex.r} Reps</p></div>
                </div>
              ))}
           </div>
        </Modal>

        <Modal isOpen={activeModal === 'diet'} title="Diet Plan" onClose={() => setActiveModal(null)}>
           <div className="space-y-6">
              {[ { m: 'Breakfast', f: '6 Egg Whites + Oats' }, { m: 'Lunch', f: 'Chicken + Rice' } ].map((m, i) => (
                <div key={i} className="border-l-2 border-brand pl-6 ml-2">
                   <h4 className="font-black text-brand text-xs uppercase">{m.m}</h4><p className="text-sm text-gray-400">{m.f}</p>
                </div>
              ))}
           </div>
        </Modal>
      </div>
    </Router>
  );
}
