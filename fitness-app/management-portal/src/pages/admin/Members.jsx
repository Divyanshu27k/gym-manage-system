import React, { useState, useRef, useEffect } from 'react';
import Header from '../../components/Header';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Edit, Trash2, X, Plus, Image as ImageIcon, Lock, CreditCard, Smartphone, Building2, CheckCircle2 } from 'lucide-react';

// ─── Reusable Payment Modal (UPI / Card / Netbanking) ────────────────────────
const PaymentModal = ({ amount, memberName, plan, onClose, onSuccess }) => {
  const [tab, setTab] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [bank, setBank] = useState('');
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);

  const BANKS = ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank', 'Bank of Baroda'];

  const handlePay = async () => {
    setPaying(true);
    await new Promise(r => setTimeout(r, 2000));
    setPaid(true);
    setTimeout(() => onSuccess('PAY-' + Math.random().toString(36).substring(2, 12).toUpperCase()), 1500);
  };

  const formatCard = v => v.replace(/\D/g, '').substring(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = v => { const d = v.replace(/\D/g, ''); return d.length >= 2 ? d.substring(0, 2) + '/' + d.substring(2, 4) : d; };

  if (paid) return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 backdrop-blur">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-[#0d1220] border border-green-500/30 rounded-3xl p-10 flex flex-col items-center gap-4 shadow-2xl">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
          <CheckCircle2 size={72} className="text-green-400" />
        </motion.div>
        <h2 className="text-2xl font-extrabold text-white">Payment Successful!</h2>
        <p className="text-gray-400 text-sm">Proceeding to complete registration…</p>
        <div className="w-8 h-1 bg-green-500 rounded-full animate-pulse" />
      </motion.div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="bg-[#0d1220] border border-white/10 rounded-3xl w-full max-w-md mx-4 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#072635] to-[#0d1220] p-5 flex justify-between items-center border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-extrabold text-white text-sm">R</div>
            <div>
              <p className="text-xs text-gray-400">Membership Payment for</p>
              <p className="text-white font-bold text-sm">{memberName || 'New Member'} · {plan}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Amount</p>
            <p className="text-xl font-extrabold text-white">₹{amount?.toLocaleString()}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          {[{ id: 'upi', icon: Smartphone, label: 'UPI' }, { id: 'card', icon: CreditCard, label: 'Card' }, { id: 'netbanking', icon: Building2, label: 'Netbanking' }].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-all ${tab === t.id ? 'border-b-2 border-blue-400 text-blue-400' : 'text-gray-400 hover:text-white'}`}>
              <t.icon size={16} />{t.label}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-4">
          {/* UPI */}
          {tab === 'upi' && (
            <div className="space-y-3">
              <p className="text-gray-400 text-sm">Enter your UPI ID</p>
              <input type="text" value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@upi"
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all" />
              <div className="flex gap-2 flex-wrap">
                {['@okaxis', '@ybl', '@paytm', '@gpay'].map(s => (
                  <button key={s} onClick={() => setUpiId(p => p.split('@')[0] + s)}
                    className="text-xs bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 px-3 py-1.5 rounded-lg transition-all">{s}</button>
                ))}
              </div>
            </div>
          )}

          {/* Card */}
          {tab === 'card' && (
            <div className="space-y-3">
              <input value={formatCard(card.number)} onChange={e => setCard({ ...card, number: e.target.value })} placeholder="1234 5678 9012 3456"
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all placeholder-gray-500 font-mono" />
              <input value={card.name} onChange={e => setCard({ ...card, name: e.target.value })} placeholder="Cardholder Name"
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all placeholder-gray-500" />
              <div className="grid grid-cols-2 gap-3">
                <input value={formatExpiry(card.expiry)} onChange={e => setCard({ ...card, expiry: e.target.value })} placeholder="MM/YY" maxLength={5}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all placeholder-gray-500 font-mono" />
                <input value={card.cvv} onChange={e => setCard({ ...card, cvv: e.target.value.replace(/\D/, '').substring(0, 3) })} placeholder="CVV" type="password" maxLength={3}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all placeholder-gray-500" />
              </div>
            </div>
          )}

          {/* Netbanking */}
          {tab === 'netbanking' && (
            <div className="space-y-3">
              <p className="text-gray-400 text-sm">Select your bank</p>
              <div className="grid grid-cols-2 gap-2">
                {BANKS.map(b => (
                  <button key={b} onClick={() => setBank(b)}
                    className={`text-xs py-2.5 px-3 rounded-xl border transition-all text-left ${bank === b ? 'border-blue-500 bg-blue-500/15 text-blue-400' : 'border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'}`}>
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Pay Button */}
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={handlePay}
            disabled={paying || (tab === 'upi' && !upiId) || (tab === 'netbanking' && !bank)}
            className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-700 hover:brightness-110 text-white font-bold rounded-2xl text-base flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2">
            {paying
              ? <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
              : <><Lock size={16} /> Pay ₹{amount?.toLocaleString()} Securely</>}
          </motion.button>
          <p className="text-center text-[11px] text-gray-600 flex items-center justify-center gap-1">
            <Lock size={10} /> Secured by Razorpay · 256-bit SSL Encryption
          </p>
        </div>
      </motion.div>
    </div>
  );
};


const Members = () => {
  const [members, setMembers] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [wizardStep, setWizardStep] = useState(1);
  const [selectedMember, setSelectedMember] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Form & Camera States
  const [formData, setFormData] = useState({ 
    name: '', email: '', plan: 'Basic Monthly', status: 'Active', weight: '', image: '', 
    months: 1, amountPaid: 499, paymentMethod: 'UPI', paymentDestination: 'gym.cult@ybl' 
  });
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const DEFAULT_PRICING = {
    'Basic Monthly': { 1: 499, 2: 998, 3: 1497, 4: 1796, 5: 2095, 6: 2499, 7: 2999, 8: 3499, 9: 3799, 10: 4099, 11: 4399, 12: 4999 },
    'Pro Yearly':    { 1: 999, 2: 1898, 3: 2697, 4: 3396, 5: 3995, 6: 4499, 7: 5099, 8: 5699, 9: 6099, 10: 6499, 11: 6899, 12: 9999 },
    'Pro Elite':     { 1: 1499, 2: 2798, 3: 3997, 4: 4996, 5: 5995, 6: 6999, 7: 7999, 8: 8999, 9: 9999, 10: 10999, 11: 11999, 12: 13999 },
    'Student Plan':  { 1: 299, 2: 548, 3: 797, 4: 1046, 5: 1245, 6: 1399, 7: 1649, 8: 1899, 9: 2099, 10: 2299, 11: 2499, 12: 2799 },
  };
  const pricing = JSON.parse(localStorage.getItem('gym-pricing') || 'null') || DEFAULT_PRICING;

  // Helper: get price for a plan + duration (uses per-month pricing from localStorage)
  const getPrice = (plan, months) => {
    const p = pricing[plan];
    if (!p) return 0;
    // If exact month key exists use it, else multiply by 1-month price
    return p[months] !== undefined ? p[months] : (p[1] || 0) * months;
  };

  useEffect(() => {
    fetchMembers();
  },[]);

  const fetchMembers = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/members');
      const data = await res.json();
      setMembers(data);
      setIsLoading(false);
    } catch (err) {
      console.error("Failed to fetch members:", err);
      setIsLoading(false);
    }
  };

  const handlePlanOrDurationChange = (plan, duration) => {
    setFormData({ ...formData, plan: plan, months: duration });
  };

  const openAddModal = () => {
    setModalMode('add');
    setWizardStep(1);
    setFormData({ 
      name: '', email: '', plan: 'Basic Monthly', status: 'Active', weight: '', image: '', 
      months: 1, amountPaid: 499, paymentMethod: 'UPI', paymentDestination: 'gym.cult@ybl' 
    });
    setIsModalOpen(true);
  };

  const openEditModal = (member) => {
    setModalMode('edit');
    setSelectedMember(member);
    setFormData({ ...member, months: 1, amountPaid: pricing[member.plan || 'Basic Monthly'], paymentMethod: 'UPI', paymentDestination: 'gym.cult@ybl' }); 
    setIsModalOpen(true);
  };

  const openDeleteModal = (member) => {
    setSelectedMember(member);
    setIsDeleteModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (modalMode === 'add') {
        // 1. Create the Member
        const res = await fetch('http://localhost:8080/api/members', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const savedMember = await res.json();
        setMembers([savedMember, ...members]);

        // 2. Automatically Log the Payment (price from admin settings)
        const calculatedAmount = getPrice(formData.plan, formData.months);
        await fetch('http://localhost:8080/api/payments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            memberName: savedMember.name,
            subscriptionPlan: savedMember.plan,
            months: formData.months,
            totalAmount: calculatedAmount,
            paymentMethod: formData.paymentMethod || 'Online Payment',
            transactionReference: formData.transactionReference || 'Member Registration'
          })
        });
      } else {
        const res = await fetch(`http://localhost:8080/api/members/${selectedMember.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const updatedMember = await res.json();
        setMembers(members.map(m => m.id === selectedMember.id ? updatedMember : m));
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error("Failed to save:", err);
    }
  };

  const handleDelete = async () => {
    try {
      await fetch(`http://localhost:8080/api/members/${selectedMember.id}`, {
        method: 'DELETE'
      });
      setMembers(members.filter(m => m.id !== selectedMember.id));
      setIsDeleteModalOpen(false);
    } catch (err) {
      console.error("Failed to delete", err);
    }
  };

  // WebRTC Camera Functions
  const startCamera = async () => {
    try {
      document.getElementById('imagePickerPopover').style.display='none';
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setIsCameraOpen(true);
      // Wait for modal to render to attach stream
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);
    } catch (err) {
      alert("Camera access denied or no camera found on this device.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
    setIsCameraOpen(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageUrl = canvas.toDataURL('image/jpeg');
      setFormData({ ...formData, image: imageUrl });
      stopCamera();
    }
  };

  return (
    <div className="flex-1 p-8 md:p-10 lg:pr-12 max-h-screen overflow-y-auto w-full custom-scrollbar relative">
      <Header />

      {/* Payment Modal — shown when member pays in Step 1 */}
      <AnimatePresence>
        {showPayModal && (
          <PaymentModal
            amount={getPrice(formData.plan, formData.months)}
            memberName={formData.name}
            plan={`${formData.plan} · ${formData.months} Month${formData.months > 1 ? 's' : ''}`}
            onClose={() => setShowPayModal(false)}
            onSuccess={(payId) => {
              setShowPayModal(false);
              // Store payment method & ref for later logging
              setFormData(prev => ({
                ...prev,
                paymentMethod: 'Online Payment',
                transactionReference: payId,
              }));
              // Move to Step 2
              setWizardStep(2);
            }}
          />
        )}
      </AnimatePresence>


      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-3xl p-8 mb-8"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Member Management</h2>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <Filter size={18} />
              <span className="text-sm font-medium">Filter</span>
            </button>
            <button 
              onClick={openAddModal}
              className="flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold rounded-xl transition-all shadow-lg shadow-[var(--color-primary)]/20"
            >
              <Plus size={18} /> Add Member
            </button>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 text-sm">
                <th className="pb-3 font-medium">Member Name</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Subscription</th>
                <th className="pb-3 font-medium">Join Date</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {members.map((member, idx) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.05 }}
                    key={member.id} 
                    className="border-b border-white/5 hover:bg-white/5 transition-colors group"
                  >
                    <td className="py-4 flex items-center gap-3">
                      <img src={member.image || `https://i.pravatar.cc/150?u=${member.id}`} alt={member.name} className="w-10 h-10 rounded-full object-cover border border-white/10" />
                      <span className="font-semibold text-gray-200">{member.name}</span>
                    </td>
                    <td className="py-4 text-gray-400 text-sm">{member.email}</td>
                    <td className="py-4 text-sm font-medium text-gray-300">{member.plan}</td>
                    <td className="py-4 text-sm text-gray-400">{member.joinDate}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${member.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {member.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                       <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => openEditModal(member)} className="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors"><Edit size={16} /></button>
                          <button onClick={() => openDeleteModal(member)} className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"><Trash2 size={16} /></button>
                       </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {members.length === 0 && (
            <div className="text-center py-10 text-gray-500">No members found.</div>
          )}
        </div>
      </motion.div>

      {/* Add / Edit Modal Overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[var(--color-bg)] border border-white/10 p-8 rounded-3xl w-full max-w-lg shadow-2xl relative"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
              
              <h2 className="text-2xl font-bold text-white mb-6">
                {modalMode === 'add' 
                  ? (wizardStep === 1 ? 'Step 1: Payment & Plan' : 'Step 2: Complete Registration') 
                  : 'Edit Member Details'}
              </h2>
              
              {modalMode === 'add' && wizardStep === 1 ? (
                <form onSubmit={(e) => { e.preventDefault(); setWizardStep(2); }} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                      <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                      <input required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" placeholder="john@example.com" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Subscription Plan</label>
                        <select value={formData.plan} onChange={e => handlePlanOrDurationChange(e.target.value, formData.months)} className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none">
                        <option>Basic Monthly</option>
                        <option>Pro Yearly</option>
                        <option>Pro Elite</option>
                        <option>Student Plan</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Duration (Months)</label>
                        <select value={formData.months} onChange={e => handlePlanOrDurationChange(formData.plan, parseInt(e.target.value) || 1)} className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none">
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

                  <div className="bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 p-4 rounded-xl flex items-center justify-between mt-4">
                     <div>
                        <p className="text-xs text-[var(--color-primary)] font-bold uppercase tracking-wider mb-1">Due Amount</p>
                        <p className="text-2xl font-bold text-white">₹ {getPrice(formData.plan, formData.months).toLocaleString()}</p>
                     </div>
                     <div className="text-right text-xs text-gray-400">Standard Plan rate applied.<br/>Auto-creating payment log.</div>
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-colors font-medium">Cancel</button>
                    <button type="button" onClick={(e) => { e.preventDefault(); if (!formData.name || !formData.email) { alert('Please fill Name & Email first.'); return; } setShowPayModal(true); }}
                      className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 hover:brightness-110 text-white font-semibold shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2">
                      <Lock size={16} /> Pay & Continue
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleSave} className="space-y-4">
                  {/* Profile Image File Upload */}
                  <div className="flex items-center gap-5 mb-2 bg-white/5 p-4 rounded-2xl border border-white/5 relative">
                     <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-500 hover:border-[var(--color-primary)] bg-black/20 overflow-hidden flex items-center justify-center flex-shrink-0 cursor-pointer transition-colors group">
                       {formData.image ? (
                         <img src={formData.image} alt="Preview" className="w-full h-full object-cover group-hover:opacity-50 transition-opacity" />
                       ) : (
                         <ImageIcon size={24} className="text-gray-500 group-hover:text-[var(--color-primary)] transition-colors" />
                       )}
                     </div>
                     <div className="flex-1 relative">
                       <label className="block text-sm font-semibold text-white mb-1">Profile Picture (Optional)</label>
                       
                       <input 
                         id="galleryUpload" type="file" accept="image/*" className="hidden" 
                         onChange={(e) => {
                           const file = e.target.files[0];
                           if (file) {
                             const reader = new FileReader();
                             reader.onloadend = () => { setFormData({ ...formData, image: reader.result }); document.getElementById('imagePickerPopover').style.display='none'; };
                             reader.readAsDataURL(file);
                           }
                         }}
                       />

                       <div className="relative inline-block mt-2">
                         <button 
                           type="button"
                           onClick={() => {
                              const popover = document.getElementById('imagePickerPopover');
                              popover.style.display = popover.style.display === 'block' ? 'none' : 'block';
                           }}
                           className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg transition-colors border border-white/10"
                         >
                           Select Image
                         </button>

                         <div id="imagePickerPopover" className="hidden absolute top-full mt-2 left-0 w-48 bg-gray-900 border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden">
                            <button type="button" onClick={() => document.getElementById('galleryUpload').click()} className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-white/10 hover:text-white border-b border-white/5 transition-colors">
                              📁 Choose from Gallery
                            </button>
                            <button type="button" onClick={startCamera} className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-colors">
                              📸 Take Live Photo
                            </button>
                         </div>
                       </div>
                     </div>
                  </div>

                  {modalMode === 'edit' && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                        <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Subscription Plan</label>
                        <select value={formData.plan} onChange={e => setFormData({...formData, plan: e.target.value})} className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none">
                          <option>Basic Monthly</option>
                          <option>Pro Yearly</option>
                          <option>Pro Elite</option>
                          <option>Student Plan</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-1">Status</label>
                      <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none">
                        <option>Active</option>
                        <option>Inactive</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-1">Weight (kg)</label>
                      <input value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} type="number" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" placeholder="75" />
                    </div>
                  </div>
                  
                  <div className="pt-4 flex gap-3">
                    {modalMode === 'add' ? (
                       <button type="button" onClick={() => setWizardStep(1)} className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-colors font-medium">Back</button>
                    ) : (
                       <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-colors font-medium">Cancel</button>
                    )}
                    <button type="submit" className="flex-1 py-3 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-medium shadow-lg transition-colors">
                      {modalMode === 'add' ? 'Complete & Save Member' : 'Update Member'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* WebRTC Camera Modal Overlay */}
      <AnimatePresence>
        {isCameraOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="bg-gray-900 border border-white/10 p-6 rounded-3xl w-full max-w-lg shadow-2xl relative"
            >
              <button onClick={stopCamera} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10 bg-black/50 p-2 rounded-full"><X size={20} /></button>
              <h2 className="text-xl font-bold text-white mb-4 text-center">Capture Live Photo</h2>
              
              <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-inner mb-6 border border-white/5">
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover mirror-mode" style={{ transform: 'scaleX(-1)' }}></video>
                <canvas ref={canvasRef} className="hidden"></canvas>
              </div>

              <div className="flex justify-center">
                <button 
                  onClick={capturePhoto} 
                  className="flex items-center gap-2 px-8 py-3 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-bold rounded-full shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.5)] transition-all"
                >
                  <Camera size={20} /> Snap Photo
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[var(--color-bg)] border border-red-500/30 p-8 rounded-3xl w-full max-w-sm shadow-2xl relative text-center"
            >
              <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={28} />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Delete Member?</h2>
              <p className="text-gray-400 text-sm mb-6">Are you sure you want to remove <strong className="text-white">{selectedMember?.name}</strong>? This action cannot be undone.</p>
              
              <div className="flex gap-3">
                <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-colors font-medium">
                  Cancel
                </button>
                <button onClick={handleDelete} className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium shadow-lg transition-colors">
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Members;
