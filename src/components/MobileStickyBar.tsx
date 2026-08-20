import React from 'react';
import { Phone, MessageCircle, Car } from 'lucide-react';
import { COMPANY_DETAILS, generateWhatsAppLink } from '../data/fleetData';

interface MobileStickyBarProps {
  onOpenBooking: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenBooking }) => {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0A0A0A]/95 border-t border-white/10 backdrop-blur-2xl p-3 px-4 shadow-[0_-10px_30px_rgba(0,0,0,0.9)]">
      <div className="max-w-md mx-auto grid grid-cols-3 gap-2">
        {/* Direct Call Button */}
        <a
          id="mobile-sticky-call-btn"
          href={`tel:${COMPANY_DETAILS.phone}`}
          className="flex flex-col items-center justify-center py-2.5 px-1 rounded-2xl bg-[#111] border border-white/10 text-white/80 hover:text-white transition-colors"
        >
          <Phone className="w-4 h-4 text-yellow-500 mb-0.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Call Desk</span>
        </a>

        {/* WhatsApp Direct Booking Button */}
        <a
          id="mobile-sticky-whatsapp-btn"
          href={generateWhatsAppLink()}
          target="_blank"
          rel="noreferrer"
          className="col-span-1 flex flex-col items-center justify-center py-2.5 px-1 rounded-2xl bg-yellow-500 hover:bg-yellow-400 text-black shadow-lg transition-colors font-bold"
        >
          <MessageCircle className="w-4 h-4 fill-current mb-0.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">WhatsApp</span>
        </a>

        {/* Quick Booking Modal Trigger */}
        <button
          type="button"
          id="mobile-sticky-reserve-btn"
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center py-2.5 px-1 rounded-2xl bg-[#111] border border-yellow-500/40 text-yellow-500 hover:bg-white/5 transition-colors"
        >
          <Car className="w-4 h-4 mb-0.5" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Reserve</span>
        </button>
      </div>
    </div>
  );
};

