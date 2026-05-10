import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Dashboard } from './pages/Dashboard';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <ScrollToTop />
      <Navbar />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Premium Footer */}
      <footer className="bg-[#002d72] text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="space-y-8">
              <div className="bg-white p-4 rounded-2xl inline-flex items-center gap-4 shadow-xl shadow-[#001738]/50">
                <div className="h-12 w-12 flex items-center justify-center bg-white rounded-xl p-1 overflow-hidden shadow-inner">
                  <img src="/surf-excel-logo.jpg" alt="Surf Excel" className="h-full w-full object-contain mix-blend-multiply" />
                </div>
                <div className="border-l-2 border-slate-200 pl-4 py-1">
                  <h2 className="text-xl font-black tracking-tight leading-none text-[#002d72]">SURF EXCEL</h2>
                  <p className="text-[10px] font-black text-[#00aaff] uppercase tracking-widest mt-1">Pakistan</p>
                </div>
              </div>
              <p className="text-blue-100 font-medium">
                The world's leading fabric care brand, empowering kids to learn and grow. Dirt is good!
              </p>
            </div>
            <div>
              <h4 className="text-lg font-black mb-6 uppercase tracking-wider text-blue-200">Quick Links</h4>
              <ul className="space-y-4 font-bold text-white">
                <li><Link to="/" className="hover:text-blue-300 transition-colors">Home</Link></li>
                <li><Link to="/products" className="hover:text-blue-300 transition-colors">Products</Link></li>
                <li><Link to="/about" className="hover:text-blue-300 transition-colors">About Us</Link></li>
                <li><Link to="/dashboard" className="hover:text-blue-300 transition-colors">Survey Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-black mb-6 uppercase tracking-wider text-blue-200">Contact</h4>
              <ul className="space-y-4 font-bold text-white">
                <li>Avari Plaza, Fatima Jinnah Road</li>
                <li>Karachi, Pakistan</li>
                <li>+92 800 12522</li>
                <li>support.pakistan@unilever.com</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-black mb-6 uppercase tracking-wider text-blue-200">Newsletter</h4>
              <p className="mb-6 font-medium text-blue-100">Get the latest laundry tips and exclusive offers.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email Address" className="bg-white/10 border border-white/20 px-4 py-3 rounded-xl focus:outline-none focus:border-white flex-grow text-white placeholder:text-blue-300" />
                <button className="bg-white px-6 py-3 rounded-xl font-black text-[#002d72] hover:bg-blue-50 transition-all shadow-lg">JOIN</button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-center font-bold text-sm text-blue-200">
            <p>© 2026 Surf Excel Pakistan | Unilever Limited. All Rights Reserved.</p>
            <div className="flex items-center gap-3">
              <img src="https://upload.wikimedia.org/wikipedia/en/8/82/Unilever_Logo.svg" alt="Unilever Logo" className="h-8 object-contain bg-white rounded p-1" />
              <span className="text-xs uppercase tracking-widest font-black text-blue-300">A Unilever Brand</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
