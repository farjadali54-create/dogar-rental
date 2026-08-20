import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  MessageCircle
} from 'lucide-react';
import { FLEET_CARS, COMPANY_DETAILS, formatPrice } from '../data/fleetData';
import { Currency } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCarId?: string;
  currentCurrency: Currency;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedCarId,
  currentCurrency,
}) => {
  const [carId, setCarId] = useState(preselectedCarId || FLEET_CARS[0].id);
  const [serviceType, setServiceType] = useState<'with_driver' | 'self_drive' | 'wedding_protocol' | 'intercity'>('with_driver');
  const [pickupLocation, setPickupLocation] = useState('Sabzazar Head Office (98-B Main Blvd, Lahore)');
  const [customLocation, setCustomLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [pickupTime, setPickupTime] = useState('10:00 AM');
  const [durationDays, setDurationDays] = useState(2);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [addFloralDecor, setAddFloralDecor] = useState(false);
  const [addAirportGreeting, setAddAirportGreeting] = useState(false);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (preselectedCarId) {
      setCarId(preselectedCarId);
    }
  }, [preselectedCarId]);

  if (!isOpen) return null;

  const selectedCar = FLEET_CARS.find((c) => c.id === carId) || FLEET_CARS[0];

  // Base Calculation
  const baseDailyRate = selectedCar.dailyRatePKR;
  let discountPercentage = 0;
  if (durationDays >= 7) discountPercentage = 15;
  else if (durationDays >= 3) discountPercentage = 8;

  let totalPKR = baseDailyRate * durationDays;
  if (discountPercentage > 0) {
    totalPKR -= (totalPKR * discountPercentage) / 100;
  }

  // Add-ons
  const floralFeePKR = addFloralDecor ? 8500 : 0;
  const airportFeePKR = addAirportGreeting ? 2500 : 0;
  totalPKR += floralFeePKR + airportFeePKR;

  const serviceTypeLabels = {
    with_driver: 'With Uniformed Chauffeur',
    self_drive: 'Self-Drive (CNIC / License Required)',
    wedding_protocol: 'VIP Wedding Barat / Protocol',
    intercity: 'Intercity Road Trip / Northern Tour',
  };

  const handleSendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const actualLoc = pickupLocation.includes('Custom') && customLocation ? customLocation : pickupLocation;

    let msg = `*New Booking Request - DOGAR RENT A CAR LAHORE*\n\n`;
    msg += `🚗 *Vehicle:* ${selectedCar.name}\n`;
    msg += `👔 *Service:* ${serviceTypeLabels[serviceType]}\n`;
    msg += `📍 *Pickup Location:* ${actualLoc}\n`;
    msg += `📅 *Start Date:* ${startDate || 'Immediate'}\n`;
    msg += `⏰ *Pickup Time:* ${pickupTime}\n`;
    msg += `⏳ *Duration:* ${durationDays} Day(s)\n`;
    if (customerName) msg += `👤 *Client Name:* ${customerName}\n`;
    if (customerPhone) msg += `📞 *Contact:* ${customerPhone}\n`;
    if (addFloralDecor) msg += `💐 *Add-on:* Fresh Floral Ribbon Wedding Decoration Included\n`;
    if (addAirportGreeting) msg += `✈️ *Add-on:* Airport Terminal Meet & Greet Included\n`;
    if (notes) msg += `📝 *Notes:* ${notes}\n`;
    msg += `\n💰 *Estimated Total:* ${formatPrice(totalPKR, 'PKR')}\n`;
    msg += `\nPlease confirm vehicle availability & schedule handover. Thank you!`;

    window.open(`https://wa.me/${COMPANY_DETAILS.whatsappRaw}?text=${encodeURIComponent(msg)}`, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#0A0A0A]/85 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          className="relative w-full max-w-2xl rounded-3xl bg-[#111] border border-white/10 shadow-2xl overflow-hidden my-6 max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-5 border-b border-white/10 bg-[#0A0A0A]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-yellow-500 font-bold text-xs">
                D
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-yellow-500 block">
                  Dogar Rent A Car Sabzazar
                </span>
                <h3 className="text-base sm:text-lg font-light text-white">
                  Reservation <span className="font-bold italic">Summary.</span>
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

          {/* Form Body */}
          <form onSubmit={handleSendToWhatsApp} className="p-8 overflow-y-auto space-y-6 flex-1 text-xs">
            {/* Selected Car preview */}
            <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-white/10 flex items-center gap-4">
              <img
                src={selectedCar.image3D}
                alt={selectedCar.name}
                referrerPolicy="no-referrer"
                className="w-24 h-16 object-contain shrink-0 filter drop-shadow-md"
              />
              <div className="flex-1">
                <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-widest block">Selected Fleet Model</span>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">{selectedCar.name}</h4>
                <div className="text-xs font-semibold text-white/60 mt-0.5">
                  {formatPrice(selectedCar.dailyRatePKR, currentCurrency)} / day
                </div>
              </div>
            </div>

            {/* Form Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Vehicle Select */}
              <div>
                <label className="text-white/60 font-medium block mb-1 text-[10px] uppercase tracking-wider">Change Vehicle</label>
                <select
                  value={carId}
                  onChange={(e) => setCarId(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
                >
                  {FLEET_CARS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({formatPrice(c.dailyRatePKR, currentCurrency)}/day)
                    </option>
                  ))}
                </select>
              </div>

              {/* Service Type */}
              <div>
                <label className="text-white/60 font-medium block mb-1 text-[10px] uppercase tracking-wider">Service Option</label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value as any)}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
                >
                  <option value="with_driver">With Professional Uniformed Chauffeur</option>
                  <option value="self_drive">Self-Drive (Verified CNIC)</option>
                  <option value="wedding_protocol">VIP Wedding Protocol & Decor</option>
                  <option value="intercity">Intercity / Northern Areas Tour</option>
                </select>
              </div>

              {/* Pickup Location */}
              <div>
                <label className="text-white/60 font-medium block mb-1 text-[10px] uppercase tracking-wider">Pickup Point in Lahore</label>
                <select
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
                >
                  <option value="Sabzazar Head Office (98-B Main Blvd, Lahore)">Sabzazar Head Office (98-B Main Blvd)</option>
                  <option value="Allama Iqbal International Airport Terminal">Allama Iqbal Airport Terminal</option>
                  <option value="DHA Lahore (Doorstep Handover)">DHA Lahore (Doorstep Handover)</option>
                  <option value="Gulberg / MM Alam Road">Gulberg / MM Alam Road</option>
                  <option value="Bahria Town Lahore">Bahria Town Lahore</option>
                  <option value="Custom Hotel or Residence Address in Lahore">Custom Hotel or Residence Address</option>
                </select>
              </div>

              {/* Rental Duration Days */}
              <div>
                <label className="text-white/60 font-medium block mb-1 text-[10px] uppercase tracking-wider flex items-center justify-between">
                  <span>Duration</span>
                  <span className="text-yellow-500 font-bold">{durationDays} Day{durationDays > 1 ? 's' : ''}</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="1"
                    max="30"
                    value={durationDays}
                    onChange={(e) => setDurationDays(parseInt(e.target.value, 10))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                  />
                  <span className="w-10 text-center font-bold bg-[#0A0A0A] py-2 rounded-xl border border-white/10 text-white shrink-0">
                    {durationDays}d
                  </span>
                </div>
              </div>

              {/* Start Date */}
              <div>
                <label className="text-white/60 font-medium block mb-1 text-[10px] uppercase tracking-wider">Pickup Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
                />
              </div>

              {/* Pickup Time */}
              <div>
                <label className="text-white/60 font-medium block mb-1 text-[10px] uppercase tracking-wider">Pickup Time</label>
                <input
                  type="text"
                  placeholder="e.g. 10:00 AM"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:border-yellow-500 focus:outline-none"
                />
              </div>

              {/* Customer Name */}
              <div>
                <label className="text-white/60 font-medium block mb-1 text-[10px] uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. Muhammad Ali"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:border-yellow-500 focus:outline-none"
                />
              </div>

              {/* Customer Phone */}
              <div>
                <label className="text-white/60 font-medium block mb-1 text-[10px] uppercase tracking-wider">Your Mobile / WhatsApp</label>
                <input
                  type="tel"
                  placeholder="0300 1234567"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:border-yellow-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Custom Location Address input */}
            {pickupLocation.includes('Custom') && (
              <div>
                <label className="text-white/60 font-medium block mb-1 text-[10px] uppercase tracking-wider">Specific Delivery Address in Lahore</label>
                <input
                  type="text"
                  placeholder="Enter house, street, or hotel name..."
                  value={customLocation}
                  onChange={(e) => setCustomLocation(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-yellow-500/40 rounded-xl px-4 py-3 text-white focus:outline-none"
                />
              </div>
            )}

            {/* Add-on check boxes */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] block">
                Optional Premium Inclusions:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className={`p-4 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                  addFloralDecor ? 'bg-yellow-500/10 border-yellow-500 text-white' : 'bg-[#0A0A0A] border-white/10 text-white/60'
                }`}>
                  <input
                    type="checkbox"
                    checked={addFloralDecor}
                    onChange={(e) => setAddFloralDecor(e.target.checked)}
                    className="rounded accent-yellow-500"
                  />
                  <div className="flex-1">
                    <span className="font-bold block text-xs">Fresh Floral Ribbon Decor</span>
                    <span className="text-[10px] text-yellow-500">+₨ 8,500 (Wedding Package)</span>
                  </div>
                </label>

                <label className={`p-4 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                  addAirportGreeting ? 'bg-yellow-500/10 border-yellow-500 text-white' : 'bg-[#0A0A0A] border-white/10 text-white/60'
                }`}>
                  <input
                    type="checkbox"
                    checked={addAirportGreeting}
                    onChange={(e) => setAddAirportGreeting(e.target.checked)}
                    className="rounded accent-yellow-500"
                  />
                  <div className="flex-1">
                    <span className="font-bold block text-xs">Airport Terminal Protocol</span>
                    <span className="text-[10px] text-yellow-500">+₨ 2,500 (Signboard Service)</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="text-white/60 font-medium block mb-1 text-[10px] uppercase tracking-wider">Additional Instructions</label>
              <textarea
                rows={2}
                placeholder="Any special route instructions, flight number, or protocol requirements..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl p-3 text-white placeholder-white/20 focus:border-yellow-500 focus:outline-none resize-none"
              />
            </div>

            {/* Total Fare & WhatsApp Action */}
            <div className="p-6 rounded-2xl bg-[#0A0A0A] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest block">
                  Total Estimated Rate ({durationDays} Days)
                </span>
                <div className="text-2xl font-light text-white">
                  {formatPrice(totalPKR, currentCurrency)}
                </div>
                {discountPercentage > 0 && (
                  <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-wider">
                    ✓ {discountPercentage}% Multi-day discount applied
                  </span>
                )}
              </div>

              <button
                type="submit"
                id="modal-submit-whatsapp-btn"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-xl"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Confirm on WhatsApp (03000500067)</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

