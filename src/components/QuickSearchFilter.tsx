import React, { useState } from 'react';
import { 
  Car, 
  UserCheck, 
  MapPin, 
  Calendar, 
  MessageCircle, 
  CheckCircle2, 
  Percent
} from 'lucide-react';
import { FLEET_CARS, COMPANY_DETAILS, formatPrice, generateWhatsAppLink } from '../data/fleetData';
import { Currency } from '../types';

interface QuickSearchFilterProps {
  currentCurrency: Currency;
  onOpenBookingWithDetails?: (carId: string, location: string, days: number, service: string) => void;
}

export const QuickSearchFilter: React.FC<QuickSearchFilterProps> = ({
  currentCurrency,
}) => {
  const [selectedCarId, setSelectedCarId] = useState(FLEET_CARS[0].id);
  const [selectedService, setSelectedService] = useState('with_driver');
  const [selectedLocation, setSelectedLocation] = useState('Sabzazar Head Office (98-B Main Blvd)');
  const [customLocation, setCustomLocation] = useState('');
  const [rentalDays, setRentalDays] = useState(2);

  const car = FLEET_CARS.find((c) => c.id === selectedCarId) || FLEET_CARS[0];

  // Calculate rate with multi-day discount
  const baseDailyRate = car.dailyRatePKR;
  let discountPercentage = 0;
  if (rentalDays >= 7) discountPercentage = 15;
  else if (rentalDays >= 3) discountPercentage = 8;

  const rawTotal = baseDailyRate * rentalDays;
  const discountAmount = (rawTotal * discountPercentage) / 100;
  const finalTotalPKR = rawTotal - discountAmount;

  const serviceLabels: Record<string, string> = {
    with_driver: 'With Uniformed Chauffeur',
    self_drive: 'Self-Drive (Verified CNIC/License)',
    wedding_protocol: 'VIP Wedding Barat / Protocol',
    intercity: 'Intercity Road Trip / Northern Tour',
  };

  const pickupLocations = [
    'Sabzazar Head Office (98-B Main Blvd, Lahore)',
    'Allama Iqbal International Airport Lahore (Terminal Meet & Greet)',
    'DHA Lahore (Phases 1 to 9 Doorstep Delivery)',
    'Gulberg / MM Alam Road Lahore',
    'Bahria Town / Johar Town Lahore',
    'Custom Hotel or Residence Address in Lahore',
  ];

  const handleWhatsAppBooking = () => {
    const loc = selectedLocation.includes('Custom') && customLocation ? customLocation : selectedLocation;
    const link = generateWhatsAppLink(
      car.name,
      serviceLabels[selectedService],
      rentalDays,
      loc,
      `Estimated Rate: ${formatPrice(finalTotalPKR, 'PKR')} (${discountPercentage > 0 ? `${discountPercentage}% multi-day discount applied` : 'Standard rate'})`
    );
    window.open(link, '_blank');
  };

  return (
    <section id="quote-estimator" className="py-12 px-4 sm:px-8 lg:px-12 bg-[#0A0A0A] border-b border-white/10 relative z-30">
      <div className="max-w-7xl mx-auto">
        <div className="p-8 sm:p-10 rounded-3xl bg-[#111] border border-white/10 shadow-2xl relative overflow-hidden">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            <div>
              <div className="text-yellow-500 text-xs font-bold uppercase tracking-[0.3em] mb-1">
                Instant Estimator
              </div>
              <h2 className="text-2xl sm:text-3xl font-light text-white">
                Book Your Ride <span className="font-bold italic">Instantly</span>
              </h2>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-[11px] uppercase tracking-wider">
                <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500" /> Transparent Pricing
              </span>
              <span className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-[11px] uppercase tracking-wider">
                <Percent className="w-3.5 h-3.5 text-yellow-500" /> Multi-Day Discounts
              </span>
            </div>
          </div>

          {/* Search Inputs Form Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* 1. Vehicle Selection */}
            <div className="space-y-2">
              <label htmlFor="quick-car-select" className="text-xs uppercase tracking-wider font-semibold text-white/70 flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5 text-yellow-500" />
                Select Vehicle
              </label>
              <select
                id="quick-car-select"
                value={selectedCarId}
                onChange={(e) => setSelectedCarId(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-full px-4 py-3 text-xs sm:text-sm text-white focus:border-yellow-500 focus:outline-none transition-colors"
              >
                {FLEET_CARS.map((c) => (
                  <option key={c.id} value={c.id} className="bg-neutral-900 text-white">
                    {c.name} ({formatPrice(c.dailyRatePKR, currentCurrency)}/day)
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Service Option */}
            <div className="space-y-2">
              <label htmlFor="quick-service-select" className="text-xs uppercase tracking-wider font-semibold text-white/70 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-yellow-500" />
                Service Type
              </label>
              <select
                id="quick-service-select"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-full px-4 py-3 text-xs sm:text-sm text-white focus:border-yellow-500 focus:outline-none transition-colors"
              >
                <option value="with_driver">With Professional Chauffeur</option>
                <option value="self_drive">Self-Drive (Security & CNIC)</option>
                <option value="wedding_protocol">VIP Wedding Protocol & Decor</option>
                <option value="intercity">Intercity / Northern Areas Tour</option>
              </select>
            </div>

            {/* 3. Pickup Location in Lahore */}
            <div className="space-y-2">
              <label htmlFor="quick-location-select" className="text-xs uppercase tracking-wider font-semibold text-white/70 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-yellow-500" />
                Pickup Location
              </label>
              <select
                id="quick-location-select"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-full px-4 py-3 text-xs sm:text-sm text-white focus:border-yellow-500 focus:outline-none transition-colors"
              >
                {pickupLocations.map((loc, i) => (
                  <option key={i} value={loc} className="bg-neutral-900 text-white">
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Duration Selector */}
            <div className="space-y-2">
              <label htmlFor="quick-days-input" className="text-xs uppercase tracking-wider font-semibold text-white/70 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-yellow-500" />
                  Duration
                </span>
                <span className="text-yellow-500 font-bold">{rentalDays} Day{rentalDays > 1 ? 's' : ''}</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="quick-days-input"
                  type="range"
                  min="1"
                  max="30"
                  value={rentalDays}
                  onChange={(e) => setRentalDays(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                />
                <span className="w-12 text-center text-xs font-bold bg-[#0A0A0A] py-2 rounded-full border border-white/10 text-white shrink-0">
                  {rentalDays}d
                </span>
              </div>
            </div>
          </div>

          {/* Custom Address Input if Selected */}
          {selectedLocation.includes('Custom') && (
            <div className="mt-4">
              <input
                type="text"
                value={customLocation}
                onChange={(e) => setCustomLocation(e.target.value)}
                placeholder="Enter exact delivery address in Lahore..."
                className="w-full bg-[#0A0A0A] border border-yellow-500/40 rounded-full px-5 py-3 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none"
              />
            </div>
          )}

          {/* Fare Summary & Instant Action Strip */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold block">
                  Estimated Total ({rentalDays} Days)
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-display font-black text-yellow-500">
                    {formatPrice(finalTotalPKR, currentCurrency)}
                  </span>
                  {discountPercentage > 0 && (
                    <span className="text-xs text-white/30 line-through">
                      {formatPrice(rawTotal, currentCurrency)}
                    </span>
                  )}
                </div>
              </div>

              {discountPercentage > 0 && (
                <div className="px-3.5 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-xs font-bold">
                  {discountPercentage}% Multi-Day Discount Applied
                </div>
              )}

              <div className="text-xs text-white/50">
                <span className="text-white font-medium block">{car.name}</span>
                <span>{serviceLabels[selectedService]}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                id="quick-whatsapp-quote-btn"
                onClick={handleWhatsAppBooking}
                className="w-full sm:w-auto bg-yellow-500 text-black px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 shadow-none"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Book on WhatsApp (0300 0500 067)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
