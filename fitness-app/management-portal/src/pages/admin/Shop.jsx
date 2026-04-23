import React, { useState } from 'react';
import Header from '../../components/Header';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Plus, Minus, ShoppingBag, Star, Zap, CheckCircle2, CreditCard, Smartphone, Building2, Lock } from 'lucide-react';

const PRODUCTS = [
  // ── T-Shirts ──────────────────────────────────────────────────────────────
  { id: 'tshirt-black', category: 'T-Shirts', name: 'CultFit Dry-Fit T-Shirt — Black', description: 'Moisture-wicking dry-fit fabric. Perfect for intense cardio & lifting sessions.', price: 799, originalPrice: 1299, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80', badge: 'Best Seller', badgeColor: 'bg-green-500', rating: 4.8, reviews: 214, sizes: ['S','M','L','XL','XXL'] },
  { id: 'tshirt-white', category: 'T-Shirts', name: 'CultFit Dry-Fit T-Shirt — White', description: 'Lightweight breathable cotton-blend tee for training & casual wear.', price: 699, originalPrice: 999, image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80', badge: 'New', badgeColor: 'bg-blue-500', rating: 4.6, reviews: 89, sizes: ['S','M','L','XL'] },
  { id: 'tshirt-red', category: 'T-Shirts', name: 'CultFit Compression Tee — Red', description: 'Full-body compression fit for maximum muscle support during heavy workouts.', price: 899, originalPrice: 1499, image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&q=80', badge: 'Hot', badgeColor: 'bg-red-500', rating: 4.7, reviews: 156, sizes: ['S','M','L','XL','XXL'] },
  { id: 'tshirt-navy', category: 'T-Shirts', name: 'Oversized Drop Shoulder Tee — Navy', description: 'Trendy oversized gym tee. Ultra-soft fleece lining, perfect for post-workout.', price: 949, originalPrice: 1399, image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&q=80', badge: null, rating: 4.5, reviews: 72, sizes: ['M','L','XL','XXL'] },
  { id: 'tshirt-camo', category: 'T-Shirts', name: 'Camo Print Sleeveless Tank — Olive', description: 'Stringer cut tank top for maximum mobility. Camo design for gym swag.', price: 599, originalPrice: 899, image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80', badge: 'Trending', badgeColor: 'bg-amber-500', rating: 4.4, reviews: 98, sizes: ['S','M','L','XL'] },
  // ── Gym Pants ─────────────────────────────────────────────────────────────
  { id: 'pant-jogger-black', category: 'Gym Pants', name: 'Pro Jogger Pants — Black', description: 'Tapered fit jogger with elastic waist & zip pockets. 4-way stretch fabric.', price: 1199, originalPrice: 1899, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80', badge: 'Best Seller', badgeColor: 'bg-green-500', rating: 4.8, reviews: 302, sizes: ['S','M','L','XL','XXL'] },
  { id: 'pant-track-grey', category: 'Gym Pants', name: 'Slim Track Pants — Grey Melange', description: 'Classic slim-fit track pant with ribbed cuffs. Cotton-poly blend for all-day comfort.', price: 999, originalPrice: 1599, image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&q=80', badge: null, rating: 4.6, reviews: 187, sizes: ['S','M','L','XL'] },
  { id: 'pant-shorts-blue', category: 'Gym Pants', name: 'Training Shorts — Royal Blue', description: 'Mesh liner, 7-inch inseam gym shorts with adjustable drawstring waist.', price: 699, originalPrice: 1099, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=400&q=80', badge: 'New', badgeColor: 'bg-blue-500', rating: 4.5, reviews: 124, sizes: ['S','M','L','XL','XXL'] },
  { id: 'pant-compression', category: 'Gym Pants', name: 'Compression Tights — Charcoal', description: 'Full-length compression leggings with anti-chafe seams. Ideal for squats & runs.', price: 1099, originalPrice: 1699, image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&q=80', badge: 'Popular', badgeColor: 'bg-purple-500', rating: 4.7, reviews: 211, sizes: ['S','M','L','XL'] },
  { id: 'pant-cargo', category: 'Gym Pants', name: 'Utility Cargo Track Pant — Olive', description: 'Multi-pocket cargo pant with reinforced knees. Streetwear meets performance.', price: 1299, originalPrice: 1999, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80', badge: 'Limited', badgeColor: 'bg-amber-600', rating: 4.6, reviews: 67, sizes: ['M','L','XL','XXL'] },
  // ── Whey Protein ──────────────────────────────────────────────────────────
  { id: 'whey-choco', category: 'Whey Protein', name: 'Whey Isolate — Double Chocolate (1kg)', description: '27g protein, 5.8g BCAAs per serving. Zero added sugar. Gluten-free.', price: 1999, originalPrice: 2999, image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&q=80', badge: 'Top Rated', badgeColor: 'bg-amber-500', rating: 4.9, reviews: 542, sizes: null },
  { id: 'whey-vanilla', category: 'Whey Protein', name: 'Whey Concentrate — Vanilla Cream (1kg)', description: '24g protein per serving. Creamy vanilla flavour. Great for shakes & recipes.', price: 1499, originalPrice: 2299, image: 'https://images.unsplash.com/photo-1612344741934-f33c8a7dfd83?w=400&q=80', badge: null, rating: 4.7, reviews: 301, sizes: null },
  { id: 'whey-strawberry', category: 'Whey Protein', name: 'Whey Blend — Strawberry Burst (1kg)', description: '25g protein blend (isolate+concentrate). Refreshing strawberry taste. Low lactose.', price: 1699, originalPrice: 2499, image: 'https://images.unsplash.com/photo-1488477181399-f923eb40b456?w=400&q=80', badge: 'New', badgeColor: 'bg-pink-500', rating: 4.6, reviews: 139, sizes: null },
  { id: 'whey-cookies', category: 'Whey Protein', name: 'Hydro Whey — Cookies & Cream (900g)', description: 'Hydrolyzed whey for ultra-fast absorption. 30g protein. Perfect post-workout.', price: 2499, originalPrice: 3499, image: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=400&q=80', badge: 'Premium', badgeColor: 'bg-fuchsia-500', rating: 4.8, reviews: 215, sizes: null },
  { id: 'whey-mango', category: 'Whey Protein', name: 'Whey Isolate — Mango Twist (1kg)', description: 'Tropical mango flavour whey isolate. 90% protein by weight. Ice cream texture.', price: 2199, originalPrice: 3199, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80', badge: 'Hot', badgeColor: 'bg-orange-500', rating: 4.7, reviews: 88, sizes: null },
  { id: 'whey-unflavoured', category: 'Whey Protein', name: 'Raw Whey — Unflavoured (1kg)', description: 'Pure unflavoured whey protein. Mix with anything. No additives, no fillers.', price: 1299, originalPrice: 1999, image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80', badge: null, rating: 4.5, reviews: 407, sizes: null },
  // ── Creatine ──────────────────────────────────────────────────────────────
  { id: 'creatine-mono', category: 'Creatine', name: 'Creatine Monohydrate — Unflavoured (300g)', description: 'Pure micronized creatine monohydrate. Increases strength, power & endurance.', price: 999, originalPrice: 1499, image: 'https://images.unsplash.com/photo-1571019613914-85f342c6a11e?w=400&q=80', badge: 'Popular', badgeColor: 'bg-purple-500', rating: 4.8, reviews: 188, sizes: null },
  { id: 'creatine-hcl', category: 'Creatine', name: 'Creatine HCL (200g)', description: 'Superior absorption. No bloating, no loading phase. 3g per serving.', price: 1299, originalPrice: 1799, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80', badge: 'Premium', badgeColor: 'bg-fuchsia-500', rating: 4.7, reviews: 97, sizes: null },
  { id: 'creatine-buffered', category: 'Creatine', name: 'Buffered Creatine (Kre-Alkalyn) 240 Caps', description: 'pH-buffered formula. No water retention. Easy capsule form — 1-2 caps daily.', price: 1499, originalPrice: 2199, image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80', badge: 'New', badgeColor: 'bg-blue-500', rating: 4.6, reviews: 63, sizes: null },
  { id: 'creatine-ethyl', category: 'Creatine', name: 'Creatine Ethyl Ester (CEE) 250g', description: 'Esterified creatine for enhanced muscle absorption. Great for hard gainers.', price: 1199, originalPrice: 1799, image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&q=80', badge: null, rating: 4.5, reviews: 44, sizes: null },
  { id: 'creatine-gummy', category: 'Creatine', name: 'Creatine Gummies — Berry Mix (60 pcs)', description: '3g creatine monohydrate per gummy serving. Delicious way to hit your creatine goal.', price: 799, originalPrice: 1299, image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80', badge: 'Trending', badgeColor: 'bg-amber-500', rating: 4.4, reviews: 115, sizes: null },
  { id: 'creatine-stack', category: 'Creatine', name: 'Creatine + Beta-Alanine Stack (400g)', description: 'Power combo of creatine monohydrate + beta-alanine. Maximize training volume.', price: 1699, originalPrice: 2499, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80', badge: 'Best Value', badgeColor: 'bg-green-600', rating: 4.8, reviews: 178, sizes: null },
  // ── Accessories ────────────────────────────────────────────────────────────
  { id: 'shaker', category: 'Accessories', name: 'Pro Shaker Bottle (700ml)', description: 'Leak-proof BPA-free shaker with mixing ball. Fits in any gym bag.', price: 399, originalPrice: 599, image: 'https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=400&q=80', badge: null, rating: 4.5, reviews: 412, sizes: null },
  { id: 'gloves', category: 'Accessories', name: 'Gym Gloves with Wrist Support (Pair)', description: 'Anti-slip full-finger gloves with built-in wrist wrap. Sizes S-XL.', price: 549, originalPrice: 849, image: 'https://images.unsplash.com/photo-1545486332-9e0999c535b2?w=400&q=80', badge: null, rating: 4.4, reviews: 133, sizes: ['S','M','L','XL'] },
];

const CATEGORIES = ['All', 'T-Shirts', 'Gym Pants', 'Whey Protein', 'Creatine', 'Accessories'];

// ─── Custom Payment Modal ───────────────────────────────────────────────────
const PaymentModal = ({ amount, onClose, onSuccess }) => {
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
    setTimeout(() => { onSuccess('PAY-' + Math.random().toString(36).substring(2,12).toUpperCase()); }, 1500);
  };

  const formatCard = (val) => val.replace(/\D/g,'').substring(0,16).replace(/(.{4})/g,'$1 ').trim();
  const formatExpiry = (val) => { const v = val.replace(/\D/g,''); return v.length >= 2 ? v.substring(0,2)+'/'+v.substring(2,4) : v; };

  if (paid) return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#0d1220] border border-green-500/30 rounded-3xl p-10 flex flex-col items-center gap-4 shadow-2xl">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
          <CheckCircle2 size={72} className="text-green-400" />
        </motion.div>
        <h2 className="text-2xl font-extrabold text-white">Payment Successful!</h2>
        <p className="text-gray-400 text-sm">Your order has been placed. 🎉</p>
        <div className="w-8 h-1 bg-green-500 rounded-full animate-pulse" />
      </motion.div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={onClose}>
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
              <p className="text-xs text-gray-400">Paying to</p>
              <p className="text-white font-bold text-sm">CultFit Pro Shop</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Amount</p>
            <p className="text-xl font-extrabold text-white">₹{amount.toLocaleString()}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          {[
            { id: 'upi', icon: Smartphone, label: 'UPI' },
            { id: 'card', icon: CreditCard, label: 'Card' },
            { id: 'netbanking', icon: Building2, label: 'Netbanking' },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-all ${tab === t.id ? 'border-b-2 border-blue-400 text-blue-400' : 'text-gray-400 hover:text-white'}`}>
              <t.icon size={16} />{t.label}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-4">
          {/* UPI Tab */}
          {tab === 'upi' && (
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">Enter your UPI ID</p>
              <input
                type="text" value={upiId} onChange={e => setUpiId(e.target.value)}
                placeholder="yourname@upi"
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all"
              />
              <div className="flex gap-2 flex-wrap">
                {['@okaxis','@ybl','@paytm','@gpay'].map(s => (
                  <button key={s} onClick={() => setUpiId(prev => prev.split('@')[0]+s)}
                    className="text-xs bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 px-3 py-1.5 rounded-lg transition-all">{s}</button>
                ))}
              </div>
            </div>
          )}

          {/* Card Tab */}
          {tab === 'card' && (
            <div className="space-y-3">
              <input value={formatCard(card.number)} onChange={e => setCard({...card, number: e.target.value})}
                placeholder="1234 5678 9012 3456"
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all placeholder-gray-500 font-mono"
              />
              <input value={card.name} onChange={e => setCard({...card, name: e.target.value})}
                placeholder="Cardholder Name"
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all placeholder-gray-500"
              />
              <div className="grid grid-cols-2 gap-3">
                <input value={formatExpiry(card.expiry)} onChange={e => setCard({...card, expiry: e.target.value})}
                  placeholder="MM/YY" maxLength={5}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all placeholder-gray-500 font-mono"
                />
                <input value={card.cvv} onChange={e => setCard({...card, cvv: e.target.value.replace(/\D/,'').substring(0,3)})}
                  placeholder="CVV" type="password" maxLength={3}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all placeholder-gray-500"
                />
              </div>
            </div>
          )}

          {/* Netbanking Tab */}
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
          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={handlePay}
            disabled={paying || (tab === 'upi' && !upiId) || (tab === 'netbanking' && !bank)}
            className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-bold rounded-2xl text-base flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {paying ? (
              <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
            ) : (
              <><Lock size={16} /> Pay ₹{amount.toLocaleString()} Securely</>
            )}
          </motion.button>

          <p className="text-center text-[11px] text-gray-600 flex items-center justify-center gap-1">
            <Lock size={10} /> Secured by Razorpay · 256-bit SSL Encryption
          </p>
        </div>
      </motion.div>
    </div>
  );
};

// ─── Main Shop Component ─────────────────────────────────────────────────────
const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState({});
  const [showPayModal, setShowPayModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const filtered = activeCategory === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const addToCart = (product) => {
    const size = selectedSize[product.id] || (product.sizes ? product.sizes[0] : null);
    setCart(prev => {
      const key = product.id + (size || '');
      const existing = prev.find(i => i.key === key);
      if (existing) return prev.map(i => i.key === key ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1, size, key }];
    });
  };

  const removeFromCart = (key) => setCart(prev => prev.filter(i => i.key !== key));
  const changeQty = (key, delta) => setCart(prev => prev.map(i => i.key === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i));

  const handlePaySuccess = (payId) => {
    setShowPayModal(false);
    setCart([]);
    setCartOpen(false);
    setSuccessMsg(`✅ Order Placed! Payment ID: ${payId}`);
    setTimeout(() => setSuccessMsg(''), 6000);
  };

  return (
    <div className="flex-1 p-8 md:p-10 lg:pr-12 max-h-screen overflow-y-auto w-full custom-scrollbar relative">
      <Header />

      {/* Success Toast */}
      <AnimatePresence>
        {successMsg && (
          <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] bg-green-500/20 border border-green-500/40 text-green-300 px-6 py-4 rounded-2xl backdrop-blur font-semibold shadow-xl">
            {successMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPayModal && <PaymentModal amount={cartTotal} onClose={() => setShowPayModal(false)} onSuccess={handlePaySuccess} />}
      </AnimatePresence>

      {/* Page Title */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-white flex items-center gap-3">
            <span className="p-2 bg-green-500/20 rounded-xl"><ShoppingBag className="text-green-400" size={28} /></span>
            Gym Shop
          </h2>
          <p className="text-gray-400 text-sm mt-1">Premium supplements, apparel & accessories</p>
        </div>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} onClick={() => setCartOpen(true)}
          className="relative flex items-center gap-2 px-5 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-2xl shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all">
          <ShoppingCart size={20} />Cart
          {cartCount > 0 && <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow">{cartCount}</span>}
        </motion.button>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-xl font-semibold text-sm transition-all ${activeCategory === cat ? 'bg-[var(--color-primary)] text-white shadow-lg' : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'}`}>
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((product, idx) => (
          <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
            className="glass-panel rounded-2xl overflow-hidden border border-white/5 flex flex-col group hover:-translate-y-1 transition-transform duration-300">
            <div className="relative overflow-hidden h-48">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              {product.badge && <span className={`absolute top-3 left-3 ${product.badgeColor} text-white text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider shadow`}>{product.badge}</span>}
              <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur rounded-lg px-2 py-1 flex items-center gap-1">
                <Star size={11} className="text-yellow-400 fill-yellow-400" />
                <span className="text-white text-xs font-semibold">{product.rating}</span>
                <span className="text-gray-400 text-[10px]">({product.reviews})</span>
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1">
              <span className="text-[10px] font-bold text-[var(--color-primary)] uppercase tracking-wider mb-1">{product.category}</span>
              <h3 className="text-sm font-bold text-white leading-snug mb-1">{product.name}</h3>
              <p className="text-xs text-gray-400 flex-1 mb-3 leading-relaxed">{product.description}</p>
              {product.sizes && (
                <div className="flex gap-1.5 mb-3 flex-wrap">
                  {product.sizes.map(s => (
                    <button key={s} onClick={() => setSelectedSize(prev => ({ ...prev, [product.id]: s }))}
                      className={`w-8 h-8 text-xs font-bold rounded-lg border transition-all ${(selectedSize[product.id] || product.sizes[0]) === s ? 'bg-[var(--color-primary)] text-white border-transparent' : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/30'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <span className="text-xl font-extrabold text-white">₹{product.price.toLocaleString()}</span>
                  <span className="text-xs text-gray-500 line-through ml-2">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="text-xs text-green-400 ml-1 font-semibold">{Math.round((1 - product.price / product.originalPrice) * 100)}% off</span>
                </div>
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => addToCart(product)}
                  className="flex items-center gap-1.5 px-3 py-2 bg-[var(--color-primary)] hover:brightness-110 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-green-500/20">
                  <ShoppingCart size={14} /> Add
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={() => setCartOpen(false)} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 250 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0d1220] border-l border-white/10 shadow-2xl z-50 flex flex-col">
              <div className="flex justify-between items-center p-6 border-b border-white/10">
                <h3 className="text-xl font-bold text-white flex items-center gap-2"><ShoppingCart size={20} className="text-green-400" /> My Cart ({cartCount})</h3>
                <button onClick={() => setCartOpen(false)} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"><X size={20} /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-gray-500">
                    <ShoppingBag size={56} className="mb-4 opacity-20" />
                    <p className="text-lg font-semibold">Your cart is empty</p>
                    <p className="text-sm mt-1">Add some products to get started</p>
                  </div>
                ) : cart.map(item => (
                  <div key={item.key} className="flex gap-4 bg-white/5 border border-white/10 rounded-2xl p-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-white">{item.name}</h4>
                      {item.size && <p className="text-xs text-gray-400">Size: {item.size}</p>}
                      <p className="text-[var(--color-primary)] font-bold text-sm mt-1">₹{(item.price * item.qty).toLocaleString()}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <button onClick={() => changeQty(item.key, -1)} className="w-7 h-7 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-white"><Minus size={12} /></button>
                        <span className="text-white font-bold">{item.qty}</span>
                        <button onClick={() => changeQty(item.key, +1)} className="w-7 h-7 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-white"><Plus size={12} /></button>
                        <button onClick={() => removeFromCart(item.key)} className="ml-auto text-red-400 hover:text-red-300 p-1"><X size={14} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {cart.length > 0 && (
                <div className="p-6 border-t border-white/10 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-medium">Total</span>
                    <span className="text-2xl font-extrabold text-white">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={() => setShowPayModal(true)}
                    className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-700 hover:brightness-110 text-white font-bold rounded-2xl text-base flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-all">
                    <Zap size={18} /> Pay ₹{cartTotal.toLocaleString()} via Razorpay
                  </motion.button>
                  <p className="text-xs text-center text-gray-500 flex items-center justify-center gap-1"><Lock size={10} /> Secure payment · 256-bit SSL</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Shop;
