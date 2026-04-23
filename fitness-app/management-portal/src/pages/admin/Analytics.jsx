import React from 'react';
import Header from '../../components/Header';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Target, TrendingDown, Scale } from 'lucide-react';

const Analytics = () => {
  // Demo tracking data removed
  const weightData = [];

  return (
    <div className="flex-1 p-8 md:p-10 lg:pr-12 max-h-screen overflow-y-auto w-full custom-scrollbar">
      <Header />
      
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Weight Analytics & Tracking</h2>
        <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 text-sm font-medium transition-colors">
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-3xl bg-gradient-to-br from-blue-500/10 to-transparent">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-blue-500/20 rounded-lg"><Scale size={20} className="text-blue-400" /></div>
            <h3 className="text-gray-400 font-medium">Current Weight</h3>
          </div>
          <p className="text-3xl font-bold text-white tracking-tight mt-2">75.2 <span className="text-lg text-gray-500">kg</span></p>
        </div>
        <div className="glass-panel p-6 rounded-3xl bg-gradient-to-br from-purple-500/10 to-transparent">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-purple-500/20 rounded-lg"><Target size={20} className="text-purple-400" /></div>
            <h3 className="text-gray-400 font-medium">Goal Weight</h3>
          </div>
          <p className="text-3xl font-bold text-white tracking-tight mt-2">75.0 <span className="text-lg text-gray-500">kg</span></p>
        </div>
        <div className="glass-panel p-6 rounded-3xl bg-gradient-to-br from-green-500/10 to-transparent">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-2 bg-green-500/20 rounded-lg"><TrendingDown size={20} className="text-green-400" /></div>
            <h3 className="text-gray-400 font-medium">Overall Progress</h3>
          </div>
          <p className="text-3xl font-bold text-green-400 tracking-tight mt-2">-9.8 <span className="text-lg text-gray-500">kg</span></p>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-8 rounded-3xl h-[450px]"
      >
        <h3 className="text-xl font-bold text-white mb-6">Master Tracking Trajectory</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={weightData} margin={{ top: 5, right: 30, left: 20, bottom: 40 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="week" stroke="#9ca3af" tick={{ fill: '#9ca3af' }} axisLine={false} tickLine={false} dy={10} />
            <YAxis domain={['dataMin - 2', 'dataMax + 2']} stroke="#9ca3af" tick={{ fill: '#9ca3af' }} axisLine={false} tickLine={false} dx={-10} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(11, 15, 25, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }} 
              itemStyle={{ color: '#e5e7eb' }}
            />
            <Line type="monotone" dataKey="target" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Target Goal" />
            <Line type="monotone" dataKey="weight" stroke="#3b82f6" strokeWidth={3} dot={{ r: 6, fill: '#0b0f19', stroke: '#3b82f6', strokeWidth: 2 }} activeDot={{ r: 8 }} name="Logged Weight" />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default Analytics;
