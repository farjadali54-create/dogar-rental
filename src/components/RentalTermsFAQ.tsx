import React, { useState } from 'react';
import { 
  FileText, 
  ShieldCheck, 
  ChevronDown, 
  UserCheck, 
  CheckCircle2 
} from 'lucide-react';

export const RentalTermsFAQ: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What documents are required to rent a car in Lahore?',
      a: 'For Pakistani residents: Original Computerized National Identity Card (CNIC), a valid Pakistani Driving License, and a refundable security deposit. For Overseas Pakistanis / Expats: Copy of Passport, NICOP, and home country driving license. The verification takes less than 10 minutes.',
    },
    {
      q: 'Can I book a car with a uniformed professional chauffeur?',
      a: 'Yes! Over 80% of our luxury clients prefer our dedicated chauffeurs. Our drivers are punctual, uniformed, background-verified, and expert navigators across Lahore (DHA, Gulberg, Bahria, Airport) and intercity routes (Islamabad Motorway, Murree, Northern Areas).',
    },
    {
      q: 'How does the WhatsApp instant booking work (03000500067)?',
      a: 'Simply click any WhatsApp button or text 03000500067 with your desired car model and dates. Our 24/7 reservation manager will instantly reply with vehicle photos, availability, and reserve your ride without tedious forms.',
    },
    {
      q: 'Do you provide doorstep car delivery in Lahore or Airport pickup?',
      a: 'Yes! We deliver cars directly to your home, office, hotel, or meet you directly at Allama Iqbal International Airport terminal with a name signboard.',
    },
    {
      q: 'What is the fuel and toll tax policy?',
      a: 'Vehicles are typically provided with full tanks and returned with the same fuel level, or fuel charges are calculated per kilometer. Motorway toll taxes (M-2, M-3, Ring Road) and parking receipts are paid by the client or included in customized all-inclusive packages.',
    },
    {
      q: 'Can I book luxury cars with floral decorations for weddings?',
      a: 'Absolutely! We offer complete Barat and Walima wedding packages including fresh red roses, white lilies, orchids, ribbons, and romantic interior setup for models like Hyundai Sonata VIP, Toyota Fortuner, and Prado V8.',
    },
  ];

  return (
    <section id="faq-section" className="py-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto bg-[#0A0A0A] border-b border-white/10">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="text-yellow-500 text-xs font-bold uppercase tracking-[0.3em] mb-3">
            Clear Policies
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white leading-tight">
            Terms & <span className="font-bold italic">Verification.</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-white/50 max-w-md font-light">
          Transparent guidelines, zero hidden clauses, and 10-minute instant handover in Lahore.
        </p>
      </div>

      {/* Requirements Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-8 rounded-3xl bg-[#111] border border-white/10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-yellow-500">
            <UserCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base uppercase tracking-wider">Pakistani Residents</h3>
          <ul className="space-y-2 text-xs text-white/70 font-light">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>Original CNIC (for verification)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>Valid Pakistani Driving License</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>Security Deposit (Refundable)</span>
            </li>
          </ul>
        </div>

        <div className="p-8 rounded-3xl bg-[#111] border border-white/10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-yellow-500">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base uppercase tracking-wider">Overseas Pakistanis</h3>
          <ul className="space-y-2 text-xs text-white/70 font-light">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>Passport Copy & NICOP</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>International / Foreign License</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>Airport Terminal Handover</span>
            </li>
          </ul>
        </div>

        <div className="p-8 rounded-3xl bg-[#111] border border-white/10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-yellow-500">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base uppercase tracking-wider">Dogar Protection</h3>
          <ul className="space-y-2 text-xs text-white/70 font-light">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>100% Comprehensive Fleet Insurance</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>24/7 Roadside Mechanical Support</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
              <span>Instant Backup Replacement</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3 max-w-4xl mx-auto">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-[#111] border border-white/10 overflow-hidden transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              className="w-full p-5 text-left flex items-center justify-between gap-4 text-sm sm:text-base font-bold text-white hover:text-yellow-500 transition-colors"
            >
              <span>{faq.q}</span>
              <ChevronDown
                className={`w-4 h-4 text-yellow-500 shrink-0 transition-transform duration-300 ${
                  openFaq === idx ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openFaq === idx && (
              <div className="px-5 pb-5 text-xs sm:text-sm text-white/70 font-light leading-relaxed border-t border-white/5 pt-4 bg-[#0A0A0A]">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

