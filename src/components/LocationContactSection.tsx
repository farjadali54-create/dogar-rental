import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Clock, 
  Navigation, 
  Copy, 
  Check, 
  ExternalLink,
  Send
} from 'lucide-react';
import { COMPANY_DETAILS, generateWhatsAppLink } from '../data/fleetData';

export const LocationContactSection: React.FC = () => {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    carInterest: 'Toyota Fortuner Legender',
    rentalDate: '',
    days: '2',
    message: '',
  });

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(COMPANY_DETAILS.address);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedMsg = `*New Booking Inquiry - Dogar Rent A Car Sabzazar*\n` +
      `👤 Name: ${contactForm.name}\n` +
      `📞 Phone: ${contactForm.phone}\n` +
      `🚗 Vehicle: ${contactForm.carInterest}\n` +
      `📅 Date: ${contactForm.rentalDate || 'Immediate'}\n` +
      `⏳ Duration: ${contactForm.days} Day(s)\n` +
      (contactForm.message ? `📝 Special Request: ${contactForm.message}\n` : '') +
      `\nPlease verify availability at Sabzazar Head Office Lahore.`;

    window.open(`https://wa.me/${COMPANY_DETAILS.whatsappRaw}?text=${encodeURIComponent(formattedMsg)}`, '_blank');
  };

  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13606.88339798583!2d74.2652156!3d31.5042318!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391903901b0b5c17%3A0x6b4f70fa07c2a7db!2sMain%20Blvd%20Sabzazar%2C%20Sabzazar%20Housing%20Scheme%20Phase%201%20%26%202%20Lahore!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s";

  return (
    <section id="location-contact" className="py-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto bg-[#0A0A0A] border-b border-white/10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="text-yellow-500 text-xs font-bold uppercase tracking-[0.3em] mb-3">
            Sabzazar Headquarters
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white leading-tight">
            Visit Us or <span className="font-bold italic">Connect.</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-white/50 max-w-md font-light">
          Main Boulevard Sabzazar with instant access to Lahore Ring Road & Motorway M-2. 24/7 client reception.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Official Contact & Socials (Col 5) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Main Address Card */}
          <div className="p-8 rounded-3xl bg-[#111] border border-white/10 shadow-2xl space-y-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-500 flex items-center gap-1.5 mb-2">
                <MapPin className="w-3.5 h-3.5" /> Official Head Office Address
              </span>
              <h3 className="text-xl font-bold text-white uppercase tracking-wider">
                DOGAR RENT A CAR
              </h3>
              <p className="text-xs text-white/70 mt-2 leading-relaxed bg-[#0A0A0A] p-4 rounded-2xl border border-white/5 font-mono">
                {COMPANY_DETAILS.address}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                id="copy-address-btn"
                onClick={handleCopyAddress}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-medium transition-all border border-white/10"
              >
                {copiedAddress ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-yellow-500" />
                    <span className="text-yellow-500 font-bold">Address Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-yellow-500" />
                    <span>Copy Full Address</span>
                  </>
                )}
              </button>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_DETAILS.address)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/30 text-yellow-500 text-xs font-bold transition-all"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>

            {/* Direct Phone & WhatsApp Box */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0A0A0A] border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-yellow-500">
                    <MessageCircle className="w-4 h-4 fill-current" />
                  </div>
                  <div>
                    <span className="text-[10px] text-white/40 uppercase font-bold tracking-wider block">WhatsApp 24/7</span>
                    <span className="font-bold text-white text-sm">{COMPANY_DETAILS.phone}</span>
                  </div>
                </div>
                <a
                  href={generateWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Chat
                </a>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0A0A0A] border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-yellow-500">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-white/40 uppercase font-bold tracking-wider block">Direct Desk</span>
                    <span className="font-bold text-white text-sm">{COMPANY_DETAILS.phoneDisplay}</span>
                  </div>
                </div>
                <a
                  href={`tel:${COMPANY_DETAILS.phone}`}
                  className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-semibold border border-white/10"
                >
                  Call
                </a>
              </div>
            </div>

            {/* Social Channels Required */}
            <div className="pt-4 border-t border-white/10">
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] block mb-3">
                Official Social Channels:
              </span>
              <div className="grid grid-cols-2 gap-3">
                <a
                  id="contact-instagram-card"
                  href={COMPANY_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl bg-[#0A0A0A] border border-white/10 hover:border-yellow-500/40 transition-all flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between">
                    <Instagram className="w-4 h-4 text-yellow-500 group-hover:scale-110 transition-transform" />
                    <ExternalLink className="w-3 h-3 text-white/30 group-hover:text-yellow-500" />
                  </div>
                  <div className="mt-3">
                    <span className="text-[10px] text-white/40 uppercase font-bold block">Instagram</span>
                    <span className="text-xs font-bold text-white truncate block">
                      {COMPANY_DETAILS.instagram}
                    </span>
                  </div>
                </a>

                <a
                  id="contact-facebook-card"
                  href={COMPANY_DETAILS.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl bg-[#0A0A0A] border border-white/10 hover:border-yellow-500/40 transition-all flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between">
                    <Facebook className="w-4 h-4 text-yellow-500 group-hover:scale-110 transition-transform" />
                    <ExternalLink className="w-3 h-3 text-white/30 group-hover:text-yellow-500" />
                  </div>
                  <div className="mt-3">
                    <span className="text-[10px] text-white/40 uppercase font-bold block">Facebook</span>
                    <span className="text-xs font-bold text-white truncate block">
                      "{COMPANY_DETAILS.facebook}"
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/10 text-xs text-yellow-500 font-medium">
              <Clock className="w-4 h-4 shrink-0" />
              <span>{COMPANY_DETAILS.operatingHours} — Night & Day Booking Desk</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Map & WhatsApp Form (Col 7) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Map Container */}
          <div className="rounded-3xl bg-[#111] border border-white/10 shadow-2xl overflow-hidden flex flex-col">
            <div className="p-4 bg-[#0A0A0A] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                <Navigation className="w-4 h-4 text-yellow-500" />
                <span>Sabzazar Main Boulevard Location Map</span>
              </div>
              <span className="text-[10px] text-yellow-500 bg-white/5 px-2.5 py-1 rounded-full border border-white/10 font-bold uppercase tracking-widest">
                Postal: 54600 Lahore
              </span>
            </div>

            {/* Embedded Google Maps Frame */}
            <div className="relative w-full h-72 sm:h-80 bg-black">
              <iframe
                title="Dogar Rent A Car Sabzazar Lahore Location"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(110%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />

              {/* Pin Overlay Card */}
              <div className="absolute top-4 left-4 bg-black/90 border border-yellow-500/50 p-3.5 rounded-2xl backdrop-blur-md shadow-2xl text-xs max-w-xs">
                <div className="flex items-center gap-2 font-bold text-yellow-500 uppercase tracking-wider">
                  <MapPin className="w-4 h-4 fill-yellow-500" />
                  DOGAR RENT A CAR LAHORE
                </div>
                <div className="text-[11px] text-white/70 mt-1 font-light">
                  98-B Main Blvd Sabzazar, Block B Phase 1 & 2
                </div>
              </div>
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="p-8 rounded-3xl bg-[#111] border border-white/10 shadow-2xl">
            <h3 className="text-xl font-light text-white mb-1 flex items-center gap-2">
              <Send className="w-4 h-4 text-yellow-500" />
              Quick Online <span className="font-bold italic">Inquiry.</span>
            </h3>
            <p className="text-xs text-white/50 mb-6 font-light">
              Submit your vehicle requirements to receive instant quote and booking schedule on WhatsApp.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/60 font-medium block mb-1 uppercase tracking-wider text-[10px]">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Farjad Ali"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:border-yellow-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-white/60 font-medium block mb-1 uppercase tracking-wider text-[10px]">WhatsApp / Mobile Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="0300 1234567"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:border-yellow-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-white/60 font-medium block mb-1 uppercase tracking-wider text-[10px]">Preferred Vehicle</label>
                  <select
                    value={contactForm.carInterest}
                    onChange={(e) => setContactForm({ ...contactForm, carInterest: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
                  >
                    <option value="Toyota Fortuner Legender">Toyota Fortuner Legender</option>
                    <option value="Toyota Land Cruiser Prado V8">Toyota Prado V8</option>
                    <option value="Honda Civic RS Turbo">Honda Civic RS Turbo</option>
                    <option value="Toyota Corolla Altis Grande">Corolla Altis Grande</option>
                    <option value="Hyundai Sonata VIP">Hyundai Sonata VIP</option>
                    <option value="Kia Sportage AWD">Kia Sportage AWD</option>
                  </select>
                </div>

                <div>
                  <label className="text-white/60 font-medium block mb-1 uppercase tracking-wider text-[10px]">Rental Date</label>
                  <input
                    type="date"
                    value={contactForm.rentalDate}
                    onChange={(e) => setContactForm({ ...contactForm, rentalDate: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-white/60 font-medium block mb-1 uppercase tracking-wider text-[10px]">Duration</label>
                  <select
                    value={contactForm.days}
                    onChange={(e) => setContactForm({ ...contactForm, days: e.target.value })}
                    className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
                  >
                    <option value="1">1 Day</option>
                    <option value="2">2 Days</option>
                    <option value="3">3 Days</option>
                    <option value="5">5 Days</option>
                    <option value="7">7 Days (Weekly)</option>
                    <option value="14">14 Days</option>
                    <option value="30">1 Month</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-white/60 font-medium block mb-1 uppercase tracking-wider text-[10px]">Special Instructions</label>
                <textarea
                  rows={2}
                  placeholder="Wedding decoration, airport terminal arrival time, self-drive requirements..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl p-3 text-white placeholder-white/20 focus:border-yellow-500 focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                id="submit-inquiry-btn"
                className="w-full py-4 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-xl"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Send Inquiry to WhatsApp (03000500067)</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

