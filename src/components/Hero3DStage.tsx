import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ShieldCheck, 
  Gauge, 
  Zap, 
  Users, 
  Fuel, 
  ArrowRight, 
  RotateCw, 
  ChevronLeft, 
  ChevronRight, 
  Eye,
  MessageCircle,
  Sliders,
  CheckCircle2
} from 'lucide-react';
import { FLEET_CARS, COMPANY_DETAILS, formatPrice, generateWhatsAppLink } from '../data/fleetData';
import { Currency, CarItem } from '../types';

interface Hero3DStageProps {
  currentCurrency: Currency;
  onOpenBooking: (carId: string) => void;
  onSelectCarDetail: (car: CarItem) => void;
}

export const Hero3DStage: React.FC<Hero3DStageProps> = ({
  currentCurrency,
  onOpenBooking,
  onSelectCarDetail,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [activeLighting, setActiveLighting] = useState<'studio' | 'gold' | 'neon'>('studio');
  const [tiltOffset, setTiltOffset] = useState({ x: 0, y: 0 });

  const currentCar = FLEET_CARS[selectedIndex];

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % FLEET_CARS.length);
    setRotationAngle(0);
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + FLEET_CARS.length) % FLEET_CARS.length);
    setRotationAngle(0);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTiltOffset({ x: x * 15, y: -y * 15 });
  };

  const handleMouseLeave = () => {
    setTiltOffset({ x: 0, y: 0 });
  };

  return (
    <section id="hero-3d-stage" className="relative pt-8 pb-16 px-4 sm:px-8 lg:px-12 bg-[#0A0A0A] border-b border-white/10 overflow-hidden">
      {/* Dynamic Minimal Background Accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-yellow-500/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Grid: Clean Minimal Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Minimal Typography & Features (Col 5) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-yellow-500 text-xs font-bold uppercase tracking-[0.3em] mb-4">
              <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
              Premium Experience
            </div>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-light leading-[1.08] text-white mb-6">
              Drive the <br/>
              <span className="font-bold italic text-white">Standard.</span>
            </h1>

            <p className="text-white/50 text-base sm:text-lg max-w-md mb-8 font-light leading-relaxed">
              Experience luxury across Lahore with Dogar Rent A Car. From Honda Civic RS and Toyota Grande to Fortuner Legender and Prado V8.
            </p>

            {/* Left Border Feature List from Design Theme */}
            <div className="flex flex-col gap-3.5 border-l-2 border-yellow-500/40 pl-5 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <span className="text-xs sm:text-sm text-white/80 uppercase tracking-wider font-medium">
                  24/7 Roadside Assistance in Lahore
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <span className="text-xs sm:text-sm text-white/80 uppercase tracking-wider font-medium">
                  VIP Uniformed Chauffeur & Self-Drive
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <span className="text-xs sm:text-sm text-white/80 uppercase tracking-wider font-medium">
                  Sabzazar Phase 1 & 2 Head Office
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                id="hero-book-now-btn"
                href={COMPANY_DETAILS.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-yellow-500 text-black px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-yellow-400 transition-colors shadow-none flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Instant WhatsApp Booking</span>
              </a>

              <button
                type="button"
                id="hero-customize-btn"
                onClick={() => onOpenBooking(currentCar.id)}
                className="px-6 py-3 rounded-full border border-white/20 text-white hover:border-white/50 text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
              >
                <span>Customize</span>
                <ArrowRight className="w-3.5 h-3.5 text-yellow-500" />
              </button>
            </div>
          </div>

          {/* Right Column: 3D Stage Viewport (Col 7) */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Top Toolbar */}
            <div className="flex items-center justify-between gap-2 px-4 py-2 rounded-2xl bg-[#111] border border-white/10 mb-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-[10px] uppercase font-bold tracking-wider hidden sm:inline">Lighting:</span>
                {(['studio', 'gold', 'neon'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setActiveLighting(mode)}
                    className={`px-3 py-1 rounded-full uppercase text-[10px] font-bold tracking-wider transition-colors ${
                      activeLighting === mode
                        ? 'bg-yellow-500 text-black'
                        : 'text-white/50 hover:text-white bg-transparent'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRotationAngle((prev) => (prev + 90) % 360)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-[11px] uppercase tracking-wider transition-colors"
                >
                  <RotateCw className="w-3 h-3 text-yellow-500" />
                  <span>{rotationAngle}°</span>
                </button>

                <div className="flex items-center gap-1 border-l border-white/10 pl-2">
                  <button
                    type="button"
                    aria-label="Previous vehicle"
                    onClick={handlePrev}
                    className="p-1 rounded-full bg-white/5 hover:bg-white/15 text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-white/40 font-mono text-xs px-1">
                    {selectedIndex + 1}/{FLEET_CARS.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next vehicle"
                    onClick={handleNext}
                    className="p-1 rounded-full bg-white/5 hover:bg-white/15 text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* 3D Showcase Stage Card */}
            <div 
              className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-3xl bg-[#111] border border-white/10 shadow-2xl overflow-hidden perspective-1000 group cursor-grab active:cursor-grabbing flex items-center justify-center"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Minimal Watermark Text */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                <span className="text-white/[0.03] text-7xl sm:text-9xl font-black italic tracking-tighter uppercase whitespace-nowrap">
                  {currentCar.brand}
                </span>
              </div>

              {/* Top Tags */}
              <div className="absolute top-5 left-5 z-20 flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-yellow-500 text-black text-[10px] font-extrabold uppercase tracking-widest">
                  {currentCar.badge || 'Executive'}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#1A1A1A] border border-white/10 text-white/70 text-[10px] font-bold uppercase tracking-wider">
                  {currentCar.modelYear}
                </span>
              </div>

              {/* Top Rate */}
              <div className="absolute top-5 right-5 z-20 text-right">
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block font-bold">Daily Rate</span>
                <span className="text-xl sm:text-2xl font-display font-black text-yellow-500">
                  {formatPrice(currentCar.dailyRatePKR, currentCurrency)}
                </span>
              </div>

              {/* 3D Animated Car Image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCar.id}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1, 
                    y: 0,
                    rotateY: tiltOffset.x + (rotationAngle * 0.05),
                    rotateX: tiltOffset.y,
                  }}
                  exit={{ opacity: 0, scale: 1.05, y: -10 }}
                  transition={{ type: 'spring', damping: 25, stiffness: 180 }}
                  className="w-full h-full flex items-center justify-center p-6 sm:p-10 transform-style-3d relative z-10"
                >
                  <img
                    src={currentCar.image3D}
                    alt={currentCar.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] transition-transform duration-300 pointer-events-none"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Bottom Overlays */}
              <div className="absolute bottom-5 left-5 z-20">
                <button
                  type="button"
                  id="hero-inspect-car-btn"
                  onClick={() => onSelectCarDetail(currentCar)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1C1C1C] hover:bg-[#252525] border border-white/10 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-yellow-500" />
                  <span>Inspect Specs</span>
                </button>
              </div>

              <div className="absolute bottom-5 right-5 z-20 text-right hidden sm:block">
                <div className="text-[10px] uppercase tracking-[0.3em] text-yellow-500 mb-0.5">Model</div>
                <div className="text-base font-bold uppercase tracking-wider text-white">{currentCar.name}</div>
                <div className="text-xs text-white/40 font-light">{currentCar.tagline}</div>
              </div>
            </div>

            {/* Fleet Selector Thumbnails Strip */}
            <div className="w-full grid grid-cols-3 sm:grid-cols-6 gap-2 mt-3">
              {FLEET_CARS.map((car, idx) => (
                <button
                  key={car.id}
                  type="button"
                  onClick={() => {
                    setSelectedIndex(idx);
                    setRotationAngle(0);
                  }}
                  className={`p-2.5 rounded-2xl border text-left transition-all ${
                    selectedIndex === idx
                      ? 'bg-[#181818] border-yellow-500 text-white'
                      : 'bg-[#0F0F0F] border-white/5 text-white/50 hover:text-white hover:border-white/20'
                  }`}
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider truncate">{car.brand}</div>
                  <div className="text-[10px] text-white/40 truncate">{car.name.replace(car.brand, '').trim()}</div>
                  <div className="text-[10px] font-bold text-yellow-500 mt-1">
                    {formatPrice(car.dailyRatePKR, currentCurrency)}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Spec Highlight Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 p-6 rounded-3xl bg-[#111] border border-white/10">
          <div className="flex items-center gap-3">
            <Gauge className="w-5 h-5 text-yellow-500 shrink-0" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Engine Power</div>
              <div className="text-sm font-bold text-white">{currentCar.horsepower}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-yellow-500 shrink-0" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Acceleration</div>
              <div className="text-sm font-bold text-white">{currentCar.specs.zeroToHundred}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-yellow-500 shrink-0" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Capacity</div>
              <div className="text-sm font-bold text-white">{currentCar.seats} Passengers VIP</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Fuel className="w-5 h-5 text-yellow-500 shrink-0" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Fuel Efficiency</div>
              <div className="text-sm font-bold text-white">{currentCar.specs.fuelAvg}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
