import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Megaphone, Menu, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="Evolve Enterprises Logo" className="h-8 w-auto object-contain" onError={(e) => { e.currentTarget.style.display = 'none' }} />
            <span className="font-display font-extrabold text-xl tracking-tight text-slate-800">Evolve Enterprises</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-wider text-slate-500">
            <Link to="/" className={`hover:text-indigo-600 transition-colors ${location.pathname === '/' ? 'text-indigo-600' : ''}`}>Home</Link>
            <Link to="/about" className={`hover:text-indigo-600 transition-colors ${location.pathname === '/about' ? 'text-indigo-600' : ''}`}>About</Link>
            <Link to="/services" className={`hover:text-indigo-600 transition-colors ${location.pathname === '/services' ? 'text-indigo-600' : ''}`}>Services</Link>
            <Link to="/packages" className={`hover:text-indigo-600 transition-colors ${location.pathname === '/packages' ? 'text-indigo-600' : ''}`}>Packages</Link>
            <Link to="/contact" className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold hover:bg-indigo-600 transition-all shadow-lg hover:-translate-y-0.5">
              Contact Us
            </Link>
          </nav>

          <button 
            className="md:hidden text-slate-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-xl font-display font-bold">
              <Link to="/" className="hover:text-indigo-600 text-slate-900">Home</Link>
              <Link to="/about" className="hover:text-indigo-600 text-slate-900">About Us</Link>
              <Link to="/services" className="hover:text-indigo-600 text-slate-900">Services</Link>
              <Link to="/packages" className="hover:text-indigo-600 text-slate-900">Packages</Link>
              <Link to="/contact" className="text-indigo-600 mt-4">Contact Us</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 pt-24">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900 mt-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo.png" alt="Evolve Enterprises Logo" className="h-10 w-auto object-contain brightness-0 invert opacity-90" onError={(e) => { e.currentTarget.style.display = 'none' }} />
              <span className="font-display font-extrabold text-2xl tracking-tight text-white drop-shadow-sm">Evolve Enterprises</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              India's premier independent media brokerage. We specialize in securing prime real estate across Print, TV, Digital, and OOH in Tamil Nadu and Pan-India.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-2">Quick Links</h4>
            <Link to="/" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm w-fit">Home</Link>
            <Link to="/about" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm w-fit">Our Story</Link>
            <Link to="/services" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm w-fit">Advertising Services</Link>
            <Link to="/packages" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm w-fit">Campaign Tiers</Link>
            <Link to="/contact" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm w-fit">Contact Inquiry</Link>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-2">Operations</h4>
            <div className="text-slate-400 text-sm leading-relaxed">
              <strong>Regional HQ:</strong><br/>
              Anna Salai, Guindy<br/>
              Chennai, Tamil Nadu 600032
            </div>
            <a href="mailto:hello@evolveenterprises.in" className="text-indigo-400 hover:text-indigo-300 transition-colors text-sm">hello@evolveenterprises.in</a>
            <span className="text-slate-400 text-sm">+91 (44) 2234-5678</span>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-2">Stay Updated</h4>
            <p className="text-slate-400 text-sm">Get insights on Indian media buying rates and slots.</p>
            <div className="flex mt-2">
              <input 
                type="email" 
                placeholder="Work Email" 
                className="bg-slate-900 border border-slate-700 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:border-indigo-500 w-full text-sm"
              />
              <button className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-r-lg transition-colors flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-500">
          <div>
            © {new Date().getFullYear()} Evolve Enterprises. All Rights Reserved.
          </div>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
