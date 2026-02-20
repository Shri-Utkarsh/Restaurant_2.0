import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Menu as MenuIcon, X, Home, Info, Phone, UtensilsCrossed, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { getCartCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'Menu', path: '/menu', icon: <UtensilsCrossed size={18} /> },
    { name: 'About', path: '/about', icon: <Info size={18} /> },
    { name: 'Contact', path: '/contact', icon: <Phone size={18} /> },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || isMobileOpen ? 'bg-bg/95 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group z-50">
            <motion.div
              whileHover={{ rotate: 180 }}
              className="relative w-8 h-8 md:w-10 md:h-10 flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-secondary rounded-full opacity-20 group-hover:scale-110 transition-transform" />
              <Sparkles className="text-secondary w-5 h-5 md:w-6 md:h-6" fill="currentColor" />
            </motion.div>
            <span className="text-2xl md:text-3xl font-bold text-text tracking-tight flex items-baseline gap-1">
              Rollin<span className="w-2 h-2 rounded-full bg-secondary block animate-pulse" />
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center bg-white/50 backdrop-blur-sm rounded-full px-6 py-2 border border-white/20 shadow-sm">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="relative px-4 py-1"
              >
                {location.pathname === item.path && (
                  <motion.div
                    layoutId="navbar-pill"
                    className="absolute inset-0 bg-primary/20 rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className={`relative z-10 text-sm font-bold transition-colors ${location.pathname === item.path ? 'text-primary-dark' : 'text-text/70 hover:text-primary-dark'
                  }`}>
                  {item.name}
                </span>
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/cart" className="group relative p-3 hover:bg-white rounded-full transition-colors">
              <ShoppingBag size={22} className="text-text group-hover:text-primary transition-colors" />
              {getCartCount() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-0 right-0 bg-accent text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm"
                >
                  {getCartCount()}
                </motion.span>
              )}
            </Link>

            <Link to="/menu">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-secondary text-text font-black px-6 py-2.5 rounded-full shadow-lg shadow-secondary/30 hover:shadow-xl hover:shadow-secondary/40 transition-shadow flex items-center gap-2"
              >
                Order Now
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
            <Link to="/cart" className="relative p-2">
              <ShoppingBag size={24} className="text-text" />
              {getCartCount() > 0 && (
                <span className="absolute top-0 right-0 bg-accent text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm">
                  {getCartCount()}
                </span>
              )}
            </Link>
            <button
              className="text-text p-2 bg-white/50 rounded-lg backdrop-blur-sm z-50"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              {isMobileOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg/95 backdrop-blur-xl absolute top-0 left-0 w-full z-40 flex flex-col pt-24 px-6 h-screen"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center gap-4 px-6 py-5 rounded-2xl font-bold text-xl transition-all ${location.pathname === item.path
                      ? 'bg-primary/20 text-text'
                      : 'text-text/60 hover:bg-white'
                    }`}
                >
                  <span className={`p-3 rounded-xl shadow-sm ${location.pathname === item.path ? 'bg-primary text-white' : 'bg-white text-text'}`}>
                    {item.icon}
                  </span>
                  {item.name}
                </Link>
              ))}
              <div className="pt-8 mt-4 border-t border-dashed border-text/10">
                <Link
                  to="/menu"
                  onClick={() => setIsMobileOpen(false)}
                  className="w-full flex items-center justify-center bg-secondary text-text font-black py-5 rounded-2xl shadow-lg shadow-secondary/20 text-xl"
                >
                  Start Ordering
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;