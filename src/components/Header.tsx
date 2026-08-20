import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Menu, 
  X, 
  Instagram, 
  Facebook
} from 'lucide-react';
import { COMPANY_DETAILS, CURRENCY_RATES, generateWhatsAppLink } from '../data/fleetData';
import { Currency } from '../types';

interface HeaderProps {
  currentCurrency: Currency;
  onCurrencyChange: (c: Currency) => void;
  onOpenBooking: (carId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentCurrency,
  onCurrencyChange,
  onOpenBooking,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Fleet', href: '#hero-3d-stage' },
    { name: 'Services', href: '#wedding-protocol' },
    { name: 'Estimator', href: '#quote-estimator' },
    { name: 'Terms', href: '#faq-section' },
    { name: 'Contact', href: '#location-contact' },
  ];

  return (
    <>
      {/* Top Minimal Info Ticker */}
      <header className="sticky top-0 z-50 transition-all duration-300">
        <div className="bg-[#0A0A0A] border-b border-white/10 px-4 sm:px-8 py-2 text-xs text-white/60">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 text-white/80 font-medium">
                <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
                Sabzazar Lahore HQ: 24/7 Available
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5 text-white/40">
                <MapPin className="w-3.5 h-3.5 text-yellow-500" />
                98-B Main Blvd, Sabzazar, Lahore
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs">
              {/* Currency Selector */}
              <div className="flex items-center gap-1.5 bg-[#141414] border border-white/10 rounded-full px-3 py-1">
                <span className="text-white/40 text-[10px] uppercase font-bold tracking-wider">Currency</span>
                <select
                  id="header-currency-select"
                  aria-label="Select currency"
                  value={currentCurrency}
                  onChange={(e) => onCurrencyChange(e.target.value as Currency)}
                  className="bg-transparent text-yellow-500 font-bold focus:outline-none cursor-pointer text-xs uppercase"
                >
                  {(Object.keys(CURRENCY_RATES) as Currency[]).map((c) => (
                    <option key={c} value={c} className="bg-neutral-900 text-neutral-100">
                      {c} ({CURRENCY_RATES[c].symbol.trim()})
                    </option>
                  ))}
                </select>
              </div>

              {/* Social Channels */}
              <div className="hidden sm:flex items-center gap-3 border-l border-white/10 pl-3">
                <a
                  id="header-instagram-link"
                  href={COMPANY_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/60 hover:text-yellow-500 transition-colors flex items-center gap-1 text-[11px]"
                  title="Instagram: @dogar_rent_acar"
                >
                  <Instagram className="w-3.5 h-3.5 text-yellow-500" />
                  <span className="hidden lg:inline">@dogar_rent_acar</span>
                </a>
                <a
                  id="header-facebook-link"
                  href={COMPANY_DETAILS.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/60 hover:text-yellow-500 transition-colors flex items-center gap-1 text-[11px]"
                  title="Facebook: Dogar Rental"
                >
                  <Facebook className="w-3.5 h-3.5 text-yellow-500" />
                  <span className="hidden lg:inline">Dogar Rental</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Clean Minimal Navbar */}
        <div 
          className={`px-4 sm:px-8 lg:px-12 transition-all duration-300 ${
            isScrolled 
              ? 'bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/10 py-4 shadow-xl' 
              : 'bg-[#0A0A0A] border-b border-white/10 py-5'
          }`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group" id="brand-logo-link">
              <div className="text-2xl font-black tracking-tighter text-white">
                DOGAR <span className="text-yellow-500">RENTAL</span>
              </div>
              <div className="hidden sm:block h-4 w-[1px] bg-white/20"></div>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.25em] text-white/40 font-medium">
                Lahore Luxury
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8 text-xs font-medium uppercase tracking-widest text-white/70">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Direct Contact & Book Now Buttons */}
            <div className="hidden sm:flex items-center gap-4">
              {/* Direct Call */}
              <a
                id="header-call-btn"
                href={`tel:${COMPANY_DETAILS.phone}`}
                className="text-xs uppercase tracking-wider text-white/70 hover:text-white font-medium flex items-center gap-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-yellow-500" />
                <span>{COMPANY_DETAILS.phoneDisplay}</span>
              </a>

              {/* Book Now Button */}
              <a
                id="header-whatsapp-booking-btn"
                href={COMPANY_DETAILS.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-yellow-500 text-black px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-yellow-400 transition-colors shadow-none flex items-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                <span>Book Now</span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              id="mobile-menu-toggle-btn"
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-neutral-900 border border-white/10 text-white/80 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-[#0A0A0A]/98 backdrop-blur-2xl pt-24 px-6 pb-8 overflow-y-auto flex flex-col justify-between border-b border-white/10">
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-xs uppercase tracking-[0.3em] text-yellow-500 font-bold">Navigation</span>
              <span className="text-xs text-white/40">Sabzazar Lahore</span>
            </div>

            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider text-white/80 hover:text-yellow-500 bg-[#111] border border-white/5 flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-yellow-500 text-xs">→</span>
                </a>
              ))}
            </nav>

            <div className="p-4 rounded-xl bg-[#111] border border-white/10 text-xs space-y-2">
              <div className="font-bold text-yellow-500 flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
                <MapPin className="w-3.5 h-3.5" /> Headquarters:
              </div>
              <p className="text-white/70 leading-relaxed font-light">
                {COMPANY_DETAILS.address}
              </p>
            </div>
          </div>

          <div className="pt-6 space-y-3">
            <a
              id="drawer-whatsapp-btn"
              href={COMPANY_DETAILS.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-yellow-500 text-black font-bold text-xs uppercase tracking-widest hover:bg-yellow-400 transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp Booking ({COMPANY_DETAILS.phone})</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                id="drawer-call-btn"
                href={`tel:${COMPANY_DETAILS.phone}`}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#141414] border border-white/10 text-white text-xs font-semibold"
              >
                <Phone className="w-3.5 h-3.5 text-yellow-500" />
                <span>Call Now</span>
              </a>
              <a
                id="drawer-instagram-btn"
                href={COMPANY_DETAILS.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#141414] border border-white/10 text-white text-xs font-semibold"
              >
                <Instagram className="w-3.5 h-3.5 text-yellow-500" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
