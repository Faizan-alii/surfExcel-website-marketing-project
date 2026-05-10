import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LayoutDashboard, ShoppingBag, Info, Phone, Home as HomeIcon } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Home', icon: HomeIcon },
  { path: '/products', label: 'Products', icon: ShoppingBag },
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/about', label: 'About Us', icon: Info },
  { path: '/contact', label: 'Contact', icon: Phone },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}>
      <div className="container mx-auto px-6">
        <div className={`glass rounded-2xl flex items-center justify-between px-8 py-4 transition-all duration-500 ${scrolled ? 'shadow-xl shadow-blue-900/5' : ''}`}>
          
          <Link to="/" className="flex items-center gap-4 group">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="h-16 w-16 bg-white rounded-2xl p-1.5 shadow-md flex items-center justify-center overflow-hidden border border-blue-50"
            >
              <img src="/surf-excel-logo.jpg" alt="Surf Excel Logo" className="h-full w-full object-contain mix-blend-multiply" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-[#002d72] tracking-tight leading-none group-hover:text-[#0056b3] transition-colors">
                SURF EXCEL
              </span>
              <span className="text-[10px] font-black tracking-widest text-[#00aaff] uppercase">
                Pakistan
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <Link 
                key={item.path}
                to={item.path}
                className={`px-5 py-2 rounded-xl text-sm font-bold transition-all relative group ${
                  location.pathname === item.path ? 'text-[#0056b3]' : 'text-slate-600 hover:text-[#00aaff]'
                }`}
              >
                {item.label}
                {location.pathname === item.path && (
                  <motion.div 
                    layoutId="nav-active"
                    className="absolute inset-0 bg-blue-50 rounded-xl -z-10"
                  />
                )}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#00aaff] transition-all duration-300 group-hover:w-2/3" />
              </Link>
            ))}
          </div>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-[#002d72] hover:bg-blue-50 rounded-xl transition-all"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 p-6 lg:hidden"
          >
            <div className="glass rounded-2xl p-4 shadow-2xl flex flex-col gap-2">
              {navItems.map((item) => (
               <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-4 px-6 py-4 rounded-xl text-lg font-bold transition-all ${
                    location.pathname === item.path ? 'bg-[#0056b3] text-white shadow-lg shadow-blue-500/30' : 'text-[#002d72] hover:bg-blue-50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
