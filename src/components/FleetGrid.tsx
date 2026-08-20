import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Fuel, 
  Gauge, 
  MessageCircle, 
  Eye, 
  CheckCircle, 
  ChevronRight,
  Briefcase
} from 'lucide-react';
import { FLEET_CARS, formatPrice, generateWhatsAppLink } from '../data/fleetData';
import { CarItem, CarCategory, Currency } from '../types';

interface FleetGridProps {
  currentCurrency: Currency;
  onSelectCarDetail: (car: CarItem) => void;
  onOpenBooking: (carId: string) => void;
}

export const FleetGrid: React.FC<FleetGridProps> = ({
  currentCurrency,
  onSelectCarDetail,
  onOpenBooking,
}) => {
  const [activeCategory, setActiveCategory] = useState<CarCategory>('all');
  const [ratePlan, setRatePlan] = useState<'daily' | 'weekly' | 'monthly'>('daily');

  const categories: { id: CarCategory; label: string }[] = [
    { id: 'all', label: 'All Vehicles' },
    { id: 'suv_v8', label: 'V8 Protocol & 4x4' },
    { id: 'sedan', label: 'Sedans' },
    { id: 'wedding', label: 'Wedding Protocol' },
    { id: 'crossover', label: 'Crossovers' },
  ];

  const filteredCars = activeCategory === 'all'
    ? FLEET_CARS
    : FLEET_CARS.filter((c) => c.category === activeCategory);

  const getPriceForPlan = (car: CarItem) => {
    if (ratePlan === 'weekly') return { amount: car.weeklyRatePKR, suffix: '/week' };
    if (ratePlan === 'monthly') return { amount: car.monthlyRatePKR, suffix: '/month' };
    return { amount: car.dailyRatePKR, suffix: '/day' };
  };

  return (
    <section id="fleet-section" className="py-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto bg-[#0A0A0A]">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="text-yellow-500 text-xs font-bold uppercase tracking-[0.3em] mb-3">
            Our Luxury Garage
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white leading-tight">
            Curated <span className="font-bold italic">Fleet.</span>
          </h2>
          <p className="text-sm sm:text-base text-white/50 mt-3 max-w-xl font-light">
            Every vehicle is mechanically verified, immaculate, and prepared for instant dispatch across Lahore and Punjab.
          </p>
        </div>

        {/* Pricing Plan Switcher */}
        <div className="flex items-center gap-1 bg-[#111] border border-white/10 p-1.5 rounded-full shrink-0">
          {(['daily', 'weekly', 'monthly'] as const).map((plan) => (
            <button
              key={plan}
              type="button"
              onClick={() => setRatePlan(plan)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                ratePlan === plan
                  ? 'bg-yellow-500 text-black'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              {plan}
            </button>
          ))}
        </div>
      </div>

      {/* Category Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors border ${
              activeCategory === cat.id
                ? 'bg-yellow-500 border-yellow-500 text-black'
                : 'bg-[#111] border-white/10 text-white/60 hover:text-white hover:border-white/20'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Car Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredCars.map((car) => {
          const priceInfo = getPriceForPlan(car);
          return (
            <motion.div
              key={car.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="group rounded-3xl bg-[#111] border border-white/10 hover:border-yellow-500/50 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-2xl"
            >
              {/* Card Image Area with Minimal Backdrop */}
              <div className="relative aspect-[16/10] bg-[#0A0A0A] p-6 flex items-center justify-center overflow-hidden border-b border-white/5">
                {/* Minimal Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                  <span className="text-white/[0.02] text-6xl font-black italic tracking-tighter uppercase">
                    {car.brand}
                  </span>
                </div>

                {/* Badge */}
                {car.badge && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-yellow-500 text-black text-[10px] font-bold uppercase tracking-widest">
                      {car.badge}
                    </span>
                  </div>
                )}

                {/* Model Year Pill */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 rounded-full bg-[#1A1A1A] border border-white/10 text-white/70 text-[10px] font-bold uppercase tracking-wider">
                    {car.modelYear}
                  </span>
                </div>

                {/* 3D Render Car Image */}
                <img
                  src={car.image3D}
                  alt={car.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain filter drop-shadow-[0_16px_30px_rgba(0,0,0,0.9)] transform group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                />

                {/* Quick Inspection Button */}
                <button
                  type="button"
                  onClick={() => onSelectCarDetail(car)}
                  className="absolute bottom-3 right-3 z-10 px-3.5 py-1.5 rounded-full bg-[#1A1A1A] hover:bg-yellow-500 hover:text-black text-white/80 border border-white/10 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Specs</span>
                </button>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-yellow-500 transition-colors uppercase tracking-wider">
                      {car.name}
                    </h3>
                  </div>
                  <p className="text-xs text-white/40 line-clamp-1 mt-1 font-light">
                    {car.tagline}
                  </p>

                  {/* Spec Icons Bar */}
                  <div className="grid grid-cols-4 gap-2 py-3 my-4 border-y border-white/10 text-xs text-white/70">
                    <div className="flex flex-col items-center justify-center p-2 rounded-2xl bg-[#181818] border border-white/5">
                      <Users className="w-3.5 h-3.5 text-yellow-500 mb-1" />
                      <span className="text-[9px] text-white/40 uppercase tracking-wider">Seats</span>
                      <span className="font-bold text-[11px] text-white">{car.seats}</span>
                    </div>

                    <div className="flex flex-col items-center justify-center p-2 rounded-2xl bg-[#181818] border border-white/5">
                      <Fuel className="w-3.5 h-3.5 text-yellow-500 mb-1" />
                      <span className="text-[9px] text-white/40 uppercase tracking-wider">Fuel</span>
                      <span className="font-bold text-[11px] text-white truncate max-w-full">{car.fuelType}</span>
                    </div>

                    <div className="flex flex-col items-center justify-center p-2 rounded-2xl bg-[#181818] border border-white/5">
                      <Gauge className="w-3.5 h-3.5 text-yellow-500 mb-1" />
                      <span className="text-[9px] text-white/40 uppercase tracking-wider">Trans</span>
                      <span className="font-bold text-[11px] text-white">Auto</span>
                    </div>

                    <div className="flex flex-col items-center justify-center p-2 rounded-2xl bg-[#181818] border border-white/5">
                      <Briefcase className="w-3.5 h-3.5 text-yellow-500 mb-1" />
                      <span className="text-[9px] text-white/40 uppercase tracking-wider">Bags</span>
                      <span className="font-bold text-[11px] text-white">{car.luggage}</span>
                    </div>
                  </div>

                  {/* Key Highlights list */}
                  <div className="space-y-1.5 text-xs text-white/60">
                    {car.features.slice(0, 2).map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px]">
                        <CheckCircle className="w-3 h-3 text-yellow-500 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price & Action Buttons */}
                <div className="pt-5 border-t border-white/10 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-white/40 block">Rate</span>
                      <span className="text-xl font-display font-black text-yellow-500">
                        {formatPrice(priceInfo.amount, currentCurrency)}
                      </span>
                      <span className="text-xs text-white/40 font-light">{priceInfo.suffix}</span>
                    </div>

                    <div className="text-right text-[11px] text-white/50">
                      <span className="text-yellow-500 font-semibold block uppercase tracking-wider text-[10px]">Available 24/7</span>
                      <span>Sabzazar, Lahore</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href={generateWhatsAppLink(car.name, 'With Driver / Self Drive', 1, 'Sabzazar Lahore')}
                      target="_blank"
                      rel="noreferrer"
                      className="py-2.5 px-3 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current" />
                      <span>WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onOpenBooking(car.id)}
                      className="py-2.5 px-3 rounded-full bg-transparent hover:border-white/50 border border-white/20 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-1 transition-colors"
                    >
                      <span>Book</span>
                      <ChevronRight className="w-3.5 h-3.5 text-yellow-500" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
