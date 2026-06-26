import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Tentang Kami', href: '#keunggulan' },
    { label: 'Layanan', href: '#layanan' },
    { label: 'Stok Alat', href: '#stok' },
    { label: 'Daftar Harga', href: '#harga' },
    { label: 'Cara Sewa', href: '#cara-sewa' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-dark/90 backdrop-blur-md border-b border-white/5 py-4 shadow-lg shadow-black/40'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            id="header-logo-link"
            href="#"
            onClick={(e) => handleScrollTo(e, '#')}
            className="flex items-center space-x-3 group"
          >
            <div className="bg-brand-orange text-white p-2 rounded-lg font-display font-black tracking-tighter text-xl transition-transform duration-300 group-hover:scale-105 shadow-md shadow-brand-orange/20">
              B11
            </div>
            <div>
              <div className="font-display font-bold text-lg leading-tight tracking-wide text-white flex items-center">
                SCAFFOLDING BROMO 11
              </div>
              <div className="text-[10px] font-mono tracking-widest text-brand-orange-light font-bold flex items-center gap-1 uppercase">
                <ShieldCheck className="w-3 h-3 text-brand-orange-light inline" />
                Surabaya Raya
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <a
                key={item.label}
                id={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-brand-orange transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            ))}
          </nav>

          {/* Call-to-Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              id="header-phone-btn"
              href="tel:+6281358584712"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700 bg-brand-gray/40 hover:bg-brand-gray-light transition-all duration-200"
            >
              <Phone className="w-4 h-4 text-brand-orange" />
              <span>0813-5858-4712</span>
            </a>
            <a
              id="header-cta-btn"
              href="#booking"
              onClick={(e) => handleScrollTo(e, '#booking')}
              className="bg-brand-orange hover:bg-brand-orange-light text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-lg shadow-brand-orange/20 hover:shadow-brand-orange/30 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Sewa Sekarang
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <a
              id="mobile-phone-shortcut"
              href="tel:+6281358584712"
              className="p-2.5 rounded-lg text-zinc-300 hover:text-white border border-zinc-800 bg-brand-gray/40 sm:hidden"
              aria-label="Call Admin"
            >
              <Phone className="w-4 h-4 text-brand-orange" />
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-lg text-zinc-300 hover:text-white border border-zinc-800 bg-brand-gray/40 hover:bg-brand-gray-light transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Slide-out */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-brand-dark/95 backdrop-blur-md border-b border-zinc-800"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  id={`mobile-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className="block px-3 py-3 rounded-lg text-base font-medium text-zinc-300 hover:text-brand-orange hover:bg-zinc-900/50 transition-all"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 border-t border-zinc-800 flex flex-col gap-3">
                <a
                  id="mobile-call-btn"
                  href="tel:+6281358584712"
                  className="flex items-center justify-center gap-3 w-full py-3 rounded-lg text-sm font-semibold text-zinc-200 border border-zinc-800 bg-brand-gray-light"
                >
                  <Phone className="w-4 h-4 text-brand-orange" />
                  Hubungi: 0813-5858-4712
                </a>
                <a
                  id="mobile-rent-btn"
                  href="#booking"
                  onClick={(e) => handleScrollTo(e, '#booking')}
                  className="flex items-center justify-center w-full py-3 rounded-lg text-sm font-semibold text-white bg-brand-orange hover:bg-brand-orange-light shadow-md shadow-brand-orange/10"
                >
                  Form Pemesanan Sewa
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
