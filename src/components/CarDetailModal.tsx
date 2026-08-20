import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ShieldCheck, 
  Gauge, 
  CheckCircle2, 
  MessageCircle, 
  Compass,
  ArrowRight
} from 'lucide-react';
import { CarItem, Currency } from '../types';
import { formatPrice, generateWhatsAppLink } from '../data/fleetData';

interface CarDetailModalProps {
  car: CarItem | null;
  onClose: () => void;
  currentCurrency: Currency;
  onOpenBooking: (carId: string) => void;
}

export const CarDetailModal: React.FC<CarDetailModalProps> = ({
  car,
  onClose,
  currentCurrency,
  onOpenBooking,
}) => {
  if (!car) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#0A0A0A]/85 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          className="relative w-full max-w-4xl rounded-3xl bg-[#111] border border-white/10 shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        >
          {/* Top Bar Header */}
          <div className="flex items-center justify-between px-8 py-5 border-b border-white/10 bg-[#0A0A0A]">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <div>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-yellow-500 block">
                  Technical Overview • {car.category}
                </span>
                <h3 className="text-lg sm:text-xl font-light text-white uppercase tracking-wider">
                  {car.name}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-8 overflow-y-auto space-y-8 flex-1 text-xs">
            {/* 3D Showcase Hero Window */}
            <div className="relative aspect-[16/9] rounded-3xl bg-[#0A0A0A] border border-white/10 flex items-center justify-center p-6 overflow-hidden">
              {/* Badge & Year */}
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                {car.badge && (
                  <span className="px-3 py-1 rounded-full bg-yellow-500 text-black text-[10px] font-bold uppercase tracking-wider shadow-lg">
                    {car.badge}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-[10px] font-mono">
                  {car.modelYear}
                </span>
              </div>

              {/* 3D Image */}
              <img
                src={car.image3D}
                alt={car.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)] pointer-events-none"
              />
            </div>

            {/* Rates Overview Cards */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-white/10">
                <span className="text-[10px] uppercase font-bold tracking-wider text-white/40 block">Daily Rate</span>
                <span className="text-base sm:text-xl font-light text-white mt-1 block">
                  {formatPrice(car.dailyRatePKR, currentCurrency)}
                </span>
                <span className="text-[10px] text-white/40 block mt-0.5">Per 24 Hours</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-white/10">
                <span className="text-[10px] uppercase font-bold tracking-wider text-white/40 block">Weekly Plan</span>
                <span className="text-base sm:text-xl font-light text-white mt-1 block">
                  {formatPrice(car.weeklyRatePKR, currentCurrency)}
                </span>
                <span className="text-[10px] text-yellow-500 font-bold block mt-0.5">Save ~10%</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-white/10">
                <span className="text-[10px] uppercase font-bold tracking-wider text-white/40 block">Monthly Plan</span>
                <span className="text-base sm:text-xl font-light text-white mt-1 block">
                  {formatPrice(car.monthlyRatePKR, currentCurrency)}
                </span>
                <span className="text-[10px] text-yellow-500 font-bold block mt-0.5">Save ~20%</span>
              </div>
            </div>

            {/* Full Spec Grid */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-3 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-yellow-500" />
                Mechanical & Engine Specifications
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#0A0A0A] border border-white/10">
                  <span className="text-white/40 block text-[10px] uppercase font-bold">Engine Capacity</span>
                  <span className="font-light text-white mt-0.5 block">{car.engine}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#0A0A0A] border border-white/10">
                  <span className="text-white/40 block text-[10px] uppercase font-bold">Horsepower</span>
                  <span className="font-light text-white mt-0.5 block">{car.horsepower}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#0A0A0A] border border-white/10">
                  <span className="text-white/40 block text-[10px] uppercase font-bold">Acceleration 0-100</span>
                  <span className="font-light text-white mt-0.5 block">{car.specs.zeroToHundred}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#0A0A0A] border border-white/10">
                  <span className="text-white/40 block text-[10px] uppercase font-bold">Fuel Economy</span>
                  <span className="font-light text-white mt-0.5 block">{car.specs.fuelAvg}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#0A0A0A] border border-white/10">
                  <span className="text-white/40 block text-[10px] uppercase font-bold">Drivetrain</span>
                  <span className="font-light text-white mt-0.5 block">{car.specs.drivetrain}</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#0A0A0A] border border-white/10">
                  <span className="text-white/40 block text-[10px] uppercase font-bold">Climate System</span>
                  <span className="font-light text-white mt-0.5 block">{car.specs.acType}</span>
                </div>
              </div>
            </div>

            {/* Features Checklist */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-yellow-500" />
                Standard Luxury Inclusions & Amenities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {car.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#0A0A0A] border border-white/5 text-white/80">
                    <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                    <span className="font-light">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Uses in Pakistan */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-3 flex items-center gap-2">
                <Compass className="w-4 h-4 text-yellow-500" />
                Recommended For
              </h4>
              <div className="flex flex-wrap gap-2">
                {car.recommendedFor.map((rec, i) => (
                  <span key={i} className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-light">
                    {rec}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="p-6 sm:p-8 border-t border-white/10 bg-[#0A0A0A] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-white/40 text-center sm:text-left font-light">
              <span className="text-white font-bold block uppercase tracking-wider">Dogar Rent A Car Sabzazar HQ</span>
              <span>Available 24/7 with Chauffeur or Self-Drive</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href={generateWhatsAppLink(car.name, 'With Chauffeur', 1, 'Sabzazar Lahore')}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none px-6 py-3.5 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Booking</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBooking(car.id);
                }}
                className="flex-1 sm:flex-none px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 border border-white/10 transition-colors"
              >
                <span>Reserve Now</span>
                <ArrowRight className="w-4 h-4 text-yellow-500" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

