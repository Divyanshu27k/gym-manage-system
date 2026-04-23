import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, Activity, CreditCard, ChevronRight } from 'lucide-react';
import Header from '../../components/Header';
import ChartWidget from '../../components/ChartWidget';

const AdminDashboard = () => {
  const [members, setMembers] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const memRes = await fetch('http://localhost:8080/api/members');
        const memData = await memRes.json();
        setMembers(memData);

        const payRes = await fetch('http://localhost:8080/api/payments');
        const payData = await payRes.json();
        setPayments(payData);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      }
    };
    fetchData();
  }, []);

  const totalRevenue = payments.reduce((acc, curr) => acc + (curr.totalAmount || 0), 0);
  const activeMembers = members.filter(m => m.status === 'Active').length;
  // Fallbacks if db empty
  const growthRate = members.length > 0 ? '+12.4%' : '0%';
  const sessions = members.length * 4;

  const stats = [
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, change: '+12.5%', isUp: true, color: 'from-green-500/20 to-emerald-500/5', icon: CreditCard, iconColor: 'text-green-400' },
    { label: 'Active Members', value: activeMembers.toLocaleString(), change: '+5.2%', isUp: true, color: 'from-blue-500/20 to-cyan-500/5', icon: Users, iconColor: 'text-blue-400' },
    { label: 'Workout Sessions', value: sessions.toLocaleString(), change: '-2.1%', isUp: false, color: 'from-purple-500/20 to-fuchsia-500/5', icon: Activity, iconColor: 'text-purple-400' },
    { label: 'Growth Rate', value: growthRate, change: '+8.4%', isUp: true, color: 'from-orange-500/20 to-amber-500/5', icon: TrendingUp, iconColor: 'text-orange-400' },
  ];

  return (
    <div className="flex-1 p-8 md:p-10 lg:pr-12 max-h-screen overflow-y-auto w-full custom-scrollbar">
      <Header />

      {/* Top Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 w-full">
        {stats.map((stat, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            key={idx}
            className={`glass-panel p-6 rounded-3xl bg-gradient-to-br ${stat.color} relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 shadow-lg`}
          >
            {/* Glow orb */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors"></div>
            
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="p-3 bg-gray-900/50 rounded-xl border border-white/5 backdrop-blur-md">
                <stat.icon size={22} className={stat.iconColor} />
              </div>
              <span className={`px-2.5 py-1 text-xs font-bold rounded-lg ${stat.isUp ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-gray-400 text-sm font-medium mb-1 relative z-10">{stat.label}</h3>
            <p className="text-3xl font-extrabold text-white tracking-tight relative z-10">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 w-full">
        {/* Main Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="glass-panel p-8 rounded-3xl xl:col-span-2 shadow-xl border border-white/5 flex flex-col relative overflow-hidden"
        >
          <div className="flex justify-between items-center mb-8 relative z-10">
            <div>
              <h2 className="text-xl font-bold text-white">Revenue & Engagement</h2>
              <p className="text-sm text-gray-400 mt-1">Weekly performance tracking</p>
            </div>
            <select className="bg-gray-800/80 border border-white/10 text-sm rounded-lg px-4 py-2 text-white outline-none focus:ring-2 focus:ring-[var(--color-primary)] cursor-pointer">
              <option>Last 7 Days</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="flex-1 relative z-10 mt-4">
             <ChartWidget payments={payments} members={members} />
          </div>
        </motion.div>

        {/* Recent Members Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="glass-panel p-8 rounded-3xl shadow-xl border border-white/5 overflow-y-auto"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-white">New Joinees</h2>
            <button className="text-sm text-[var(--color-primary)] hover:brightness-125 font-medium">View All</button>
          </div>
          
          <div className="space-y-4">
            {members.length === 0 ? (
               <div className="text-gray-500 text-sm text-center py-5">No members found.</div>
            ) : members.slice(0, 6).map((user, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer border border-transparent hover:border-white/5 group">
                <img src={user.image || `https://i.pravatar.cc/150?u=${user.id}`} alt={user.name} className="w-12 h-12 rounded-full border border-gray-600 object-cover" />
                <div className="flex-1">
                  <h4 className="font-semibold text-[15px] text-white group-hover:text-[var(--color-primary)] transition-colors">{user.name}</h4>
                  <p className="text-xs text-gray-400 mt-0.5">{user.plan}</p>
                </div>
                <div className="text-right flex flex-col items-end gap-1">
                  <span className="text-[11px] text-gray-500 font-medium">{user.joinDate}</span>
                  <ChevronRight size={14} className="text-gray-600 group-hover:text-white transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
