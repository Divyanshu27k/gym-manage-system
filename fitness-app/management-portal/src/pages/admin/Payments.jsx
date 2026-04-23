import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Plus, IndianRupee, FileText, X } from 'lucide-react';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    memberName: '', subscriptionPlan: 'Basic Monthly', months: 1, totalAmount: 499,
    paymentMethod: 'UPI', transactionReference: 'gym.cult@ybl'
  });

  const DEFAULT_PRICING = {
    'Basic Monthly': { 1: 499, 2: 998, 3: 1497, 4: 1796, 5: 2095, 6: 2499, 7: 2999, 8: 3499, 9: 3799, 10: 4099, 11: 4399, 12: 4999 },
    'Pro Yearly':    { 1: 999, 2: 1898, 3: 2697, 4: 3396, 5: 3995, 6: 4499, 7: 5099, 8: 5699, 9: 6099, 10: 6499, 11: 6899, 12: 9999 },
    'Pro Elite':     { 1: 1499, 2: 2798, 3: 3997, 4: 4996, 5: 5995, 6: 6999, 7: 7999, 8: 8999, 9: 9999, 10: 10999, 11: 11999, 12: 13999 },
    'Student Plan':  { 1: 299, 2: 548, 3: 797, 4: 1046, 5: 1245, 6: 1399, 7: 1649, 8: 1899, 9: 2099, 10: 2299, 11: 2499, 12: 2799 },
  };
  const pricing = JSON.parse(localStorage.getItem('gym-pricing') || 'null') || DEFAULT_PRICING;

  const getPrice = (plan, months) => {
    const p = pricing[plan];
    if (!p) return 0;
    return p[months] !== undefined ? p[months] : (p[1] || 0) * months;
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/payments');
      const data = await res.json();
      setPayments(data.reverse());
    } catch (err) {
      console.error(err);
    }
  };

  const handlePlanChange = (plan, months) => {
    setFormData({ ...formData, subscriptionPlan: plan, months: months, totalAmount: getPrice(plan, months) });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:8080/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      setIsModalOpen(false);
      fetchPayments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex-1 p-8 md:p-10 lg:pr-12 max-h-screen overflow-y-auto w-full custom-scrollbar relative">
      <Header />
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel rounded-3xl p-8 mb-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-green-500/20 rounded-xl text-green-400"><CreditCard size={24} /></div>
             <h2 className="text-2xl font-bold text-white">Payment & Memberships</h2>
          </div>
          <button 
            onClick={() => { setFormData({ memberName: '', subscriptionPlan: 'Basic Monthly', months: 1, totalAmount: 499 }); setIsModalOpen(true); }}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-green-500/20"
          >
            <Plus size={18} /> Add New Payment
          </button>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 text-sm">
                <th className="pb-3 font-medium">Txn ID</th>
                <th className="pb-3 font-medium">Member Name</th>
                <th className="pb-3 font-medium">Plan Selected</th>
                <th className="pb-3 font-medium">Method</th>
                <th className="pb-3 font-medium">Amount Paid</th>
                <th className="pb-3 font-medium text-right">Date</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {payments.map((pay, idx) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
                    key={pay.id} className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-4 text-sm font-mono text-gray-500">#{pay.id.toString().padStart(5, '0')}</td>
                    <td className="py-4 font-semibold text-gray-200">{pay.memberName}</td>
                    <td className="py-4 text-sm text-[var(--color-primary)] font-medium bg-[var(--color-primary)]/10 px-2 rounded-lg inline-block mt-3">{pay.subscriptionPlan}</td>
                    <td className="py-4 text-sm text-gray-300">
                      <span className="bg-white/10 px-2 py-1 rounded-md text-xs">{pay.paymentMethod || 'N/A'}</span>
                      {pay.transactionReference && <p className="text-[10px] text-gray-500 mt-1">{pay.transactionReference}</p>}
                    </td>
                    <td className="py-4 font-bold text-green-400 flex items-center gap-1 mt-3"><IndianRupee size={14}/> {pay.totalAmount?.toLocaleString()}</td>
                    <td className="py-4 text-sm text-gray-400 text-right">{pay.paymentDate}</td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {payments.length === 0 && <div className="text-center py-10 text-gray-500">No payment records found.</div>}
        </div>
      </motion.div>

      {/* Add Payment Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[var(--color-bg)] border border-white/10 p-8 rounded-3xl w-full max-w-lg shadow-2xl relative"
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-white"><X size={20} /></button>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2"><FileText className="text-green-400"/> Log Payment</h2>
              
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Subscribing Member Name</label>
                  <input required value={formData.memberName} onChange={e => setFormData({...formData, memberName: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="e.g. John Doe" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Subscription Plan</label>
                    <select value={formData.subscriptionPlan} onChange={e => handlePlanChange(e.target.value, formData.months)} className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500">
                      {Object.keys(pricing).map(k => <option key={k} value={k}>{k}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Duration (Months)</label>
                    <select value={formData.months} onChange={e => handlePlanChange(formData.subscriptionPlan, parseInt(e.target.value) || 1)} className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500">
                      <option value="1">1 Month</option>
                      <option value="2">2 Months</option>
                      <option value="3">3 Months</option>
                      <option value="4">4 Months</option>
                      <option value="5">5 Months</option>
                      <option value="6">6 Months (Recommended)</option>
                      <option value="7">7 Months</option>
                      <option value="8">8 Months</option>
                      <option value="9">9 Months</option>
                      <option value="10">10 Months</option>
                      <option value="11">11 Months</option>
                      <option value="12">12 Months (Yearly)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Total Amount (₹)</label>
                    <input required min="0" value={formData.totalAmount} onChange={e => setFormData({...formData, totalAmount: parseInt(e.target.value) || 0})} type="number" className="w-full bg-white/5 border border-green-500/30 rounded-xl px-4 py-2.5 text-green-400 font-bold focus:outline-none focus:ring-2 focus:ring-green-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Payment Overide / Method</label>
                    <div className="flex gap-2">
                       <select value={formData.paymentMethod} onChange={e => setFormData({...formData, paymentMethod: e.target.value})} className="w-1/3 bg-gray-800 border border-white/10 rounded-xl px-2 py-2.5 text-white focus:outline-none text-sm">
                         <option>UPI</option>
                         <option>Bank</option>
                         <option>Cash</option>
                       </select>
                       <input required={formData.paymentMethod !== 'Cash'} value={formData.transactionReference} onChange={e => setFormData({...formData, transactionReference: e.target.value})} type="text" placeholder={formData.paymentMethod === 'UPI' ? 'UPI ID' : 'Account/Ref'} disabled={formData.paymentMethod === 'Cash'} className="w-2/3 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white focus:outline-none disabled:opacity-50 text-sm" />
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 font-medium">Cancel</button>
                  <button type="submit" className="flex-1 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-medium shadow-[0_0_15px_rgba(34,197,94,0.4)]">Record Transaction</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Payments;
