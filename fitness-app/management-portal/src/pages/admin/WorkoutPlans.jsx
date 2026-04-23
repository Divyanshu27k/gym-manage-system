import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Utensils, Scale, Activity, Plus, Edit, Trash2, X } from 'lucide-react';

const WorkoutPlans = () => {
  const [activeTab, setActiveTab] = useState('plans');
  const [dietFilter, setDietFilter] = useState('gain');

  // Dynamic Data States
  const [plans, setPlans] = useState([]);
  const [gainTips, setGainTips] = useState([]);
  const [lossTips, setLossTips] = useState([]);
  const [diets, setDiets] = useState([]);

  useEffect(() => {
    fetchModules();
  }, []);

  const fetchModules = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/modules');
      const data = await res.json();
      setPlans(data.filter(m => m.category === 'plans'));
      setGainTips(data.filter(m => m.category === 'weight-gain'));
      setLossTips(data.filter(m => m.category === 'weight-loss'));
      setDiets(data.filter(m => m.category === 'diet'));
    } catch (err) {
      console.error("Failed to fetch modules:", err);
    }
  };

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedItem, setSelectedItem] = useState(null);
  const [formData, setFormData] = useState({ title: '', desc: '', level: 'Beginner', type: 'gain', description: '' });

  // Helpers
  const getActiveData = () => {
    switch (activeTab) {
      case 'plans': return plans;
      case 'weight-gain': return gainTips;
      case 'weight-loss': return lossTips;
      case 'diet': return diets.filter(d => d.type === dietFilter);
      default: return [];
    }
  };

  const openForm = (mode, item = null) => {
    setModalMode(mode);
    setSelectedItem(item);
    if (item) setFormData({ ...item, desc: item.description || item.desc }); // Handle backend naming
    else setFormData({ title: '', desc: '', level: 'Beginner', type: dietFilter });
    setIsModalOpen(true);
  };

  const handleDeleteTrigger = (item) => {
    setSelectedItem(item);
    setIsDeleteModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const itemData = { 
      title: formData.title, 
      description: formData.desc, // API uses description
      level: formData.level, 
      type: formData.type, 
      category: activeTab 
    };

    try {
      if (modalMode === 'add') {
        await fetch('http://localhost:8080/api/modules', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(itemData)
        });
      } else {
        await fetch(`http://localhost:8080/api/modules/${selectedItem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(itemData)
        });
      }
      setIsModalOpen(false);
      fetchModules();
    } catch (err) {
      console.error("Failed to save module:", err);
    }
  };

  const executeDelete = async () => {
    try {
      await fetch(`http://localhost:8080/api/modules/${selectedItem.id}`, {
        method: 'DELETE'
      });
      setIsDeleteModalOpen(false);
      fetchModules();
    } catch (err) {
      console.error("Failed to delete module:", err);
    }
  };

  return (
    <div className="flex-1 p-8 md:p-10 lg:pr-12 max-h-screen overflow-y-auto w-full custom-scrollbar relative">
      <Header />
      
      {/* Top Tabs Navigation */}
      <div className="glass-panel p-2 mb-8 rounded-2xl flex max-w-fit overflow-x-auto">
         {['plans', 'weight-gain', 'weight-loss', 'diet'].map(tab => (
           <button 
             key={tab}
             onClick={() => setActiveTab(tab)}
             className={`whitespace-nowrap px-6 py-2.5 rounded-xl font-medium text-sm transition-all ${
               activeTab === tab ? 'bg-white/10 text-white shadow-lg' : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
             }`}
           >
             {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
           </button>
         ))}
      </div>

      {/* Main Content Area */}
      <motion.div 
        key={activeTab} 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="glass-panel p-8 rounded-3xl"
      >
        <div className="flex justify-between items-center mb-6">
           <div className="flex items-center gap-3">
             <div className="p-3 bg-[var(--color-primary)]/20 rounded-xl text-[var(--color-primary)]">
               {activeTab === 'plans' && <Dumbbell size={24} />}
               {activeTab === 'weight-gain' && <Scale size={24} />}
               {activeTab === 'weight-loss' && <Activity size={24} />}
               {activeTab === 'diet' && <Utensils size={24} />}
             </div>
             <h2 className="text-2xl font-bold text-white capitalize">
               {activeTab.replace('-', ' ')} Management
             </h2>
           </div>
           
           <button 
             onClick={() => openForm('add')}
             className="flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold rounded-xl transition-all shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.3)]"
           >
             <Plus size={18} /> Add New {activeTab === 'plans' ? 'Plan' : 'Tip'}
           </button>
        </div>

        {/* Diet Specific Sub-Tabs Filter */}
        {activeTab === 'diet' && (
          <div className="flex gap-3 mb-6">
            <button onClick={() => setDietFilter('gain')} className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors border ${dietFilter === 'gain' ? 'bg-blue-500/20 text-blue-400 border-blue-500/50' : 'border-white/10 text-gray-400 hover:bg-white/5'}`}>Weight Gain Diet</button>
            <button onClick={() => setDietFilter('loss')} className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors border ${dietFilter === 'loss' ? 'bg-red-500/20 text-red-400 border-red-500/50' : 'border-white/10 text-gray-400 hover:bg-white/5'}`}>Weight Loss Diet</button>
          </div>
        )}

        {/* Grid Display of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-4">
          <AnimatePresence>
            {getActiveData().map((item, i) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={item.id} 
                className="bg-white/5 p-6 rounded-3xl border border-white/5 relative overflow-hidden group hover:border-[var(--color-primary)]/40 transition-colors flex flex-col"
              >
                 <h3 className="text-lg font-bold text-white mb-2 pr-16">{item.title}</h3>
                 <p className="text-gray-400 text-sm mb-6 flex-1 line-clamp-4">{item.desc}</p>
                 
                 <div className="flex justify-between items-center text-sm font-medium mt-auto">
                    {activeTab === 'plans' && <span className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] px-3 py-1 rounded-full text-xs box-border">{item.level}</span>}
                    {activeTab !== 'plans' && <span className="text-gray-500 text-xs">Informative Module</span>}
                    
                    <div className="flex gap-2">
                       <button onClick={() => openForm('edit', item)} className="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"><Edit size={16} /></button>
                       <button onClick={() => handleDeleteTrigger(item)} className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"><Trash2 size={16} /></button>
                    </div>
                 </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {getActiveData().length === 0 && (
             <div className="col-span-full text-center py-10 text-gray-500">No entries added yet. Click 'Add New' to begin.</div>
          )}
        </div>
      </motion.div>

      {/* --- ADD / EDIT MODAL OVERLAY --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[var(--color-bg)] border border-white/10 p-8 rounded-3xl w-full max-w-lg shadow-2xl relative"
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"><X size={20} /></button>
              
              <h2 className="text-2xl font-bold text-white mb-6">
                {modalMode === 'add' ? `Add ${activeTab === 'plans' ? 'Plan' : 'Tip/Diet'}` : 'Edit Details'}
              </h2>
              
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Title Name</label>
                  <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" placeholder="E.g., Hypertrophy Master" />
                </div>
                
                {activeTab === 'plans' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Difficulty Level</label>
                    <select value={formData.level} onChange={e => setFormData({...formData, level: e.target.value})} className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>
                )}

                {activeTab === 'diet' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Diet Focus Area</label>
                    <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
                      <option value="gain">Weight Gain Routine</option>
                      <option value="loss">Weight Loss Routine</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">In-Depth Description / Rules</label>
                  <textarea required value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" placeholder="Write full details or instructional tips here..."></textarea>
                </div>
                
                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-colors font-medium">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-medium shadow-lg transition-colors">
                    {modalMode === 'add' ? 'Save Module' : 'Update Module'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- DELETE CONFIRMATION MODAL --- */}
      <AnimatePresence>
        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[var(--color-bg)] border border-red-500/30 p-8 rounded-3xl w-full max-w-sm shadow-2xl relative text-center"
            >
              <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={28} />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Delete Module?</h2>
              <p className="text-gray-400 text-sm mb-6">Are you sure you want to remove <strong className="text-white">{selectedItem?.title}</strong>? This action cannot be undone.</p>
              
              <div className="flex gap-3">
                <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-colors font-medium">Cancel</button>
                <button onClick={executeDelete} className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium shadow-lg transition-colors">Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default WorkoutPlans;
