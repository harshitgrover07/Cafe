import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Instagram, Facebook, Clock, UtensilsCrossed, ExternalLink, Lock } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

// --- Custom Router Utilities ---

export const useLocation = () => {
  const [pathname, setPathname] = useState(window.location.hash.replace(/^#/, '') || '/');

  useEffect(() => {
    const handleHashChange = () => {
      setPathname(window.location.hash.replace(/^#/, '') || '/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return { pathname };
};

export const Link: React.FC<{ 
  to: string; 
  children: React.ReactNode; 
  className?: string; 
  onClick?: () => void 
}> = ({ to, children, className, onClick }) => {
  return (
    <a 
      href={`#${to}`} 
      className={`${className} cursor-pointer`}
      onClick={() => {
        if (onClick) onClick();
      }}
    >
      {children}
    </a>
  );
};

const NavLink: React.FC<{ to: string; label: string; onClick?: () => void, mobile?: boolean }> = ({ to, label, onClick, mobile }) => {
  const { pathname } = useLocation();
  const isActive = pathname === to;
  
  const baseClasses = "transition-colors duration-200 font-medium";
  const mobileClasses = `block px-4 py-3 text-lg border-b border-brand-cream/10 ${isActive ? 'text-brand-terracotta bg-brand-cream/5' : 'text-gray-600'}`;
  const desktopClasses = `${isActive ? 'text-brand-terracotta border-b-2 border-brand-terracotta' : 'text-gray-700 hover:text-brand-terracotta'}`;

  return (
    <Link 
      to={to} 
      className={mobile ? mobileClasses : desktopClasses}
      onClick={onClick}
    >
      {label}
    </Link>
  );
};

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-brand-cream/90 backdrop-blur-sm py-4'}`}>
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-terracotta rounded-full flex items-center justify-center text-white">
              <span className="font-serif font-bold text-xl">R</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-gray-800 text-lg leading-tight tracking-wide">REFECTIONS</span>
              <span className="text-xs text-brand-terracotta tracking-widest uppercase font-medium">Cafe & Bistro</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" label="Home" />
            <NavLink to="/menu" label="Menu" />
            <NavLink to="/gallery" label="Gallery" />
            <NavLink to="/about" label="About" />
            <NavLink to="/contact" label="Contact" />
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center gap-2 text-gray-600 hover:text-brand-terracotta font-medium">
              <Phone size={18} />
              <span>{BUSINESS_INFO.displayPhone}</span>
            </a>
            <Link to="/reservations" className="bg-brand-terracotta hover:bg-orange-800 text-white px-5 py-2 rounded-full font-bold transition-colors shadow-sm">
              Book Table
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-gray-800 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-white transform transition-transform duration-300 md:hidden pt-24 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <nav className="flex flex-col h-full">
          <NavLink to="/" label="Home" mobile onClick={() => setIsMenuOpen(false)} />
          <NavLink to="/menu" label="Menu" mobile onClick={() => setIsMenuOpen(false)} />
          <NavLink to="/reservations" label="Reservations" mobile onClick={() => setIsMenuOpen(false)} />
          <NavLink to="/order" label="Order Online" mobile onClick={() => setIsMenuOpen(false)} />
          <NavLink to="/gallery" label="Gallery" mobile onClick={() => setIsMenuOpen(false)} />
          <NavLink to="/about" label="About & Team" mobile onClick={() => setIsMenuOpen(false)} />
          <NavLink to="/contact" label="Contact & Location" mobile onClick={() => setIsMenuOpen(false)} />
          
          <div className="mt-auto p-6 bg-brand-cream space-y-4">
            <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center justify-center gap-2 bg-white border border-gray-200 py-3 rounded-lg w-full text-brand-terracotta font-bold shadow-sm">
              <Phone size={20} />
              Call Now
            </a>
            <Link 
              to="/reservations" 
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-brand-terracotta text-white py-3 rounded-lg w-full font-bold shadow-md"
            >
              <UtensilsCrossed size={20} />
              Reserve a Table
            </Link>
          </div>
        </nav>
      </div>

      {/* Spacer for fixed header */}
      <div className="h-20"></div>
    </>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-terracotta rounded-full flex items-center justify-center text-white">
                <span className="font-serif font-bold text-sm">R</span>
              </div>
              <span className="font-serif font-bold text-xl">Refections Cafe</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              A cozy neighborhood cafe in Sector 35 focused on quality, ambience, and friendly service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-terracotta transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-terracotta transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Info */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-brand-terracotta">Visit Us</h3>
            <div className="space-y-3 text-gray-300 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-brand-terracotta" />
                <p>{BUSINESS_INFO.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-brand-terracotta" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white transition-colors">{BUSINESS_INFO.displayPhone}</a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-1 shrink-0 text-brand-terracotta" />
                <div>
                  <p>Daily: 10:00 AM — 11:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-brand-terracotta">Explore</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><Link to="/menu" className="hover:text-brand-terracotta transition-colors">Menu</Link></li>
              <li><Link to="/reservations" className="hover:text-brand-terracotta transition-colors">Reservations</Link></li>
              <li><Link to="/order" className="hover:text-brand-terracotta transition-colors">Order Online</Link></li>
              <li><Link to="/about" className="hover:text-brand-terracotta transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-brand-terracotta transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Refections Cafe. All rights reserved.</p>
          <div className="flex gap-4 items-center">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Safety & Hygiene Standards</span>
            <div className="w-px h-3 bg-gray-600 mx-2"></div>
            <Link to="/admin" className="flex items-center gap-1 hover:text-white transition-colors text-gray-600">
              <Lock size={12} /> Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};