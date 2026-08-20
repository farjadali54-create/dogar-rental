import React from 'react';
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Clock, 
  ChevronRight,
  ArrowUp
} from 'lucide-react';
import { COMPANY_DETAILS } from '../data/fleetData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-32 lg:pb-20 text-white/50 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          {/* Brand & Address Column (Col 5) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#111] border border-white/20 flex items-center justify-center font-bold text-base text-yellow-500">
                D
              </div>
              <div>
                <span className="font-bold text-base text-white tracking-widest block uppercase">
                  DOGAR <span className="text-yellow-500">RENT A CAR</span>
                </span>
                <span className="text-[9px] text-white/40 uppercase tracking-[0.2em] font-medium block">
                  Sabzazar, Lahore
                </span>
              </div>
            </div>

            <p className="text-white/50 leading-relaxed font-light text-xs max-w-sm">
              Lahore’s premier luxury and executive vehicle rental agency based in Sabzazar Phase 1 & 2. Specializing in Toyota Fortuner Legender, Prado V8 protocol escorts, wedding Barat decor fleets, and 24/7 chauffeur services.
            </p>

            {/* Official Head Office Address */}
            <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-white/10 text-white/70 space-y-1.5 font-light">
              <div className="flex items-center gap-1.5 text-yellow-500 font-bold text-[10px] uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>Head Office:</span>
              </div>
              <p className="text-xs leading-relaxed text-white/80 font-mono">
                {COMPANY_DETAILS.address}
              </p>
            </div>
          </div>

          {/* Quick Fleet Links (Col 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Luxury Fleet
            </h4>
            <ul className="space-y-2.5 font-light">
              <li>
                <a href="#fleet" className="hover:text-yellow-500 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-yellow-500" />
                  <span>Toyota Fortuner Legender</span>
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-yellow-500 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-yellow-500" />
                  <span>Toyota Prado V8 TX-L</span>
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-yellow-500 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-yellow-500" />
                  <span>Honda Civic RS Turbo</span>
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-yellow-500 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-yellow-500" />
                  <span>Toyota Corolla Altis Grande</span>
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-yellow-500 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-yellow-500" />
                  <span>Hyundai Sonata VIP</span>
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-yellow-500 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-yellow-500" />
                  <span>Kia Sportage AWD</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Socials (Col 4) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
              Connect 24/7
            </h4>

            <div className="space-y-3">
              <a
                href={COMPANY_DETAILS.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#0A0A0A] border border-white/10 hover:border-yellow-500/50 transition-colors group"
              >
                <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500 group-hover:text-black transition-colors">
                  <MessageCircle className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <span className="text-[10px] text-white/40 uppercase font-bold tracking-wider block">WhatsApp Direct</span>
                  <span className="font-bold text-white text-xs">{COMPANY_DETAILS.phone}</span>
                </div>
              </a>

              <a
                href={`tel:${COMPANY_DETAILS.phone}`}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#0A0A0A] border border-white/10 hover:border-yellow-500/50 transition-colors group"
              >
                <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500 group-hover:text-black transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-white/40 uppercase font-bold tracking-wider block">Hotline Call</span>
                  <span className="font-bold text-white text-xs">{COMPANY_DETAILS.phoneDisplay}</span>
                </div>
              </a>

              {/* Social Channels */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={COMPANY_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0A0A0A] border border-white/10 hover:border-yellow-500/40 transition-colors text-white"
                >
                  <Instagram className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                  <span className="truncate text-[10px] font-medium">@dogar_rent_acar</span>
                </a>

                <a
                  href={COMPANY_DETAILS.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-[#0A0A0A] border border-white/10 hover:border-yellow-500/40 transition-colors text-white"
                >
                  <Facebook className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                  <span className="truncate text-[10px] font-medium">Dogar Rental</span>
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[10px] text-white/40 uppercase tracking-widest pt-2">
              <Clock className="w-3.5 h-3.5 text-yellow-500" />
              <span>Open 24 Hours • 7 Days a Week</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-white/40 uppercase tracking-widest font-light">
          <p>© {new Date().getFullYear()} DOGAR RENT A CAR LAHORE. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <span>SABZAZAR PHASE 1 & 2, LAHORE 54600</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1 text-white/60 hover:text-yellow-500 transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

