import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Plus, Edit, Trash2, X, Eye, EyeOff,
  Shield, User, Lock, Crown, Building2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCompany } from '../../context/CompanyContext';

const ROLES = [
  { id: 'COMPANY_ADMIN', label: 'Gym Admin',    color: 'text-yellow-400 bg-yellow-400/15 border-yellow-400/30', icon: Crown,  access: 'Full Access — All Modules' },
  { id: 'manager',       label: 'Manager',       color: 'text-blue-400 bg-blue-400/15 border-blue-400/30',       icon: Shield, access: 'Members, Payments, Analytics, Shop' },
  { id: 'receptionist',  label: 'Receptionist',  color: 'text-green-400 bg-green-400/15 border-green-400/30',   icon: User,   access: 'Members & Payments only' },
  { id: 'trainer',       label: 'Trainer',        color: 'text-purple-400 bg-purple-400/15 border-purple-400/30',icon: Users,  access: 'Members, Workout Plans, Shop & Analytics' },
];

const getRoleMeta = (roleId) => ROLES.find(r => r.id === roleId) || ROLES[0];

const EMPTY_FORM = { name: '', username: '', email: '', password: '', role: 'receptionist', status: 'Active' };

const UserManagement = () => {
  const { getCompanyUsers, saveCompanyUsers, adminUser } = useAuth();
  const { activeCompany } = useCompany();
  const companyId = activeCompany?.id || adminUser?.companyId;

  const [users, setUsers] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [showPass, setShowPass] = useState(false);
  const [toast, setToast] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (companyId) {
      setUsers(getCompanyUsers(companyId));
    }
  }, [companyId]);

  const persist = (list) => {
    setUsers(list);
    if (companyId) saveCompanyUsers(companyId, list);
  };

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3500); };

  const openAdd = () => { setEditUser(null); setForm(EMPTY_FORM); setShowPass(false); setModalOpen(true); };
  const openEdit = (u) => { setEditUser(u); setForm({ ...u, password: '' }); setShowPass(false); setModalOpen(true); };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name || !form.username || (!editUser && !form.password)) return;
    const dupe = users.find(u => u.username === form.username && u.id !== editUser?.id);
    if (dupe) { showToast('❌ Username already exists!'); return; }

    let updated;
    if (editUser) {
      updated = users.map(u => u.id === editUser.id
        ? { ...u, ...form, password: form.password || u.password }
        : u);
      showToast('✅ User updated successfully!');
    } else {
      const newUser = {
        ...form, companyId,
        id: `u-${companyId}-${Date.now()}`,
        createdAt: new Date().toISOString().split('T')[0],
        lastLogin: '—',
        avatar: `https://i.pravatar.cc/150?u=${form.username}`,
      };
      updated = [newUser, ...users];
      showToast('✅ User created successfully!');
    }
    persist(updated);
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (deleteModal?.role === 'COMPANY_ADMIN') { showToast('❌ Cannot delete Gym Admin!'); setDeleteModal(null); return; }
    persist(users.filter(u => u.id !== deleteModal.id));
    setDeleteModal(null);
    showToast('🗑 User removed.');
  };

  const toggleStatus = (uid) => {
    persist(users.map(u => u.id === uid ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u));
  };

  const filtered = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.username?.toLowerCase().includes(search.toLowerCase()) ||
    u.role?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex-1 p-8 md:p-10 max-h-screen overflow-y-auto w-full relative">
      <Header />

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] bg-[#0d1220] border border-white/10 text-white px-6 py-3 rounded-2xl shadow-xl text-sm font-medium">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-white flex items-center gap-3">
            <span className="p-2 bg-blue-500/20 rounded-xl"><Users className="text-blue-400" size={26} /></span>
            User Management
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Manage staff for <span className="text-white font-semibold">{activeCompany?.name || 'your gym'}</span>
          </p>
        </div>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
          onClick={openAdd}
          className="flex items-center gap-2 px-5 py-3 bg-[var(--color-primary)] hover:brightness-110 text-white font-semibold rounded-2xl shadow-lg text-sm transition-all">
          <Plus size={18} /> Add User
        </motion.button>
      </div>

      {/* Role Legend */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {ROLES.map(role => (
          <div key={role.id} className="border border-white/8 rounded-2xl p-3 flex items-start gap-3 bg-white/3">
            <div className={`p-2 rounded-xl border ${role.color}`}><role.icon size={14} /></div>
            <div>
              <p className={`text-xs font-bold uppercase tracking-wider ${role.color.split(' ')[0]}`}>{role.label}</p>
              <p className="text-[10px] text-gray-500 mt-0.5 leading-snug">{role.access}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="mb-5">
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, username or role..."
          className="w-full max-w-md bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50 placeholder-gray-500 text-sm" />
      </div>

      {/* Users Table */}
      <div className="glass-panel rounded-3xl overflow-hidden border border-white/5">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/10 text-gray-400 text-xs uppercase tracking-wider">
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Username</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Created</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filtered.map((user, idx) => {
                const role = getRoleMeta(user.role);
                return (
                  <motion.tr key={user.id}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    className="border-b border-white/5 hover:bg-white/3 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={user.avatar || `https://i.pravatar.cc/150?u=${user.id}`} alt={user.name}
                          className="w-9 h-9 rounded-full object-cover border-2 border-white/10" />
                        <div>
                          <p className="font-semibold text-white text-sm">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-sm text-gray-300 bg-white/5 px-2 py-1 rounded-lg font-mono">{user.username}</code>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border ${role.color}`}>
                        <role.icon size={11} /> {role.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => user.role !== 'COMPANY_ADMIN' && toggleStatus(user.id)}
                        className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                          user.status === 'Active'
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30'
                            : 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30'
                        } ${user.role === 'COMPANY_ADMIN' ? 'cursor-default' : 'cursor-pointer'}`}>
                        {user.status}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-500">{user.createdAt}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openEdit(user)} className="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-xl transition-colors">
                          <Edit size={14} />
                        </button>
                        {user.role !== 'COMPANY_ADMIN' && (
                          <button onClick={() => setDeleteModal(user)} className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-colors">
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-14 text-gray-500">
            <Users size={44} className="mx-auto mb-3 opacity-20" />
            <p className="font-semibold">No users found.</p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0d1220] border border-white/10 rounded-3xl p-8 w-full max-w-lg shadow-2xl relative">
              <button onClick={() => setModalOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-white"><X size={20} /></button>
              <h2 className="text-2xl font-extrabold text-white mb-6">{editUser ? '✏️ Edit User' : '➕ Add Staff Member'}</h2>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-400 mb-1 block">Full Name *</label>
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="John Smith"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-400 mb-1 block">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="john@gym.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-400 mb-1 block">Username *</label>
                  <div className="relative">
                    <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input required value={form.username} onChange={e => setForm({ ...form, username: e.target.value.toLowerCase().replace(/\s/g, '') })}
                      placeholder="johnsmith"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50 font-mono" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-400 mb-1 block">
                    Password {editUser ? '(leave blank to keep)' : '*'}
                  </label>
                  <div className="relative">
                    <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input type={showPass ? 'text' : 'password'} required={!editUser}
                      value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                      placeholder={editUser ? 'Leave blank to keep' : 'Set password'}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-10 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50" />
                    <button type="button" onClick={() => setShowPass(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                      {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-400 mb-1 block">Role *</label>
                    <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}
                      className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none">
                      {ROLES.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-400 mb-1 block">Status</label>
                    <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                      className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none">
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                </div>

                {/* Role preview */}
                <div className={`p-3 rounded-xl border flex items-center gap-3 ${getRoleMeta(form.role).color}`}>
                  {React.createElement(getRoleMeta(form.role).icon, { size: 14 })}
                  <div>
                    <p className="text-xs font-bold">{getRoleMeta(form.role).label}</p>
                    <p className="text-[11px] opacity-70">{getRoleMeta(form.role).access}</p>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setModalOpen(false)}
                    className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 text-sm">Cancel</button>
                  <button type="submit"
                    className="flex-1 py-3 rounded-xl bg-[var(--color-primary)] hover:brightness-110 text-white font-semibold text-sm shadow-lg">
                    {editUser ? 'Save Changes' : 'Create User'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Modal */}
      <AnimatePresence>
        {deleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0d1220] border border-red-500/20 rounded-3xl p-8 w-full max-w-sm shadow-2xl text-center">
              <div className="w-14 h-14 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 size={24} className="text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Remove User?</h3>
              <p className="text-gray-400 text-sm mb-6">
                Remove <span className="text-white font-semibold">{deleteModal.name}</span> from {activeCompany?.name}? This cannot be undone.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteModal(null)}
                  className="flex-1 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 text-sm">Cancel</button>
                <button onClick={handleDelete}
                  className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold text-sm">Yes, Remove</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserManagement;
