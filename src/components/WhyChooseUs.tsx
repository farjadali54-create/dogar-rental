import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Users, 
  KeyRound, 
  Fuel
} from 'lucide-react';
import { COMPANY_DETAILS } from '../data/fleetData';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Zero Breakdown Guarantee',
      desc: 'All vehicles undergo 45-point mechanical inspection before dispatch. 100% genuine parts and immaculate air conditioning.',
    },
    {
      icon: Users,
      title: 'VIP Uniformed Chauffeurs',
      desc: 'Courteous, verified, suit-and-tie drivers with expert knowledge of Lahore routes and protocol etiquette.',
    },
    {
      icon: MapPin,
      title: 'Lahore Doorstep Delivery',
      desc: 'Get your car delivered directly to your doorstep in DHA, Gulberg, Bahria, or ready upon landing at Allama Iqbal Airport.',
    },
    {
      icon: KeyRound,
      title: 'Hassle-Free Self Drive',
      desc: 'Quick 10-minute CNIC/Passport verification for self-drive clients with transparent, refundable security deposits.',
    },
    {
      icon: Clock,
      title: '24/7 Sabzazar Operations',
      desc: 'Our Sabzazar Phase 1 & 2 Main Boulevard dispatch office never sleeps. Late-night emergency bookings welcome.',
    },
    {
      icon: Fuel,
      title: 'Transparent Pricing & Fuel',
      desc: 'No hidden charges, no surprise fees. Clear daily rates and straightforward motorway toll/fuel settlement.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto bg-[#0A0A0A] border-b border-white/10">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="text-yellow-500 text-xs font-bold uppercase tracking-[0.3em] mb-3">
            The Dogar Advantage
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white leading-tight">
            Engineered for <span className="font-bold italic">Reliability.</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-white/50 max-w-md font-light">
          Over a decade of setting the benchmark for luxury vehicle hire across Lahore, Pakistan.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-[#111] border border-white/10 hover:border-yellow-500/50 transition-all duration-300 shadow-2xl group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-yellow-500 mb-6 group-hover:bg-yellow-500 group-hover:text-black transition-colors">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white uppercase tracking-wider">
                {item.title}
              </h3>
              <p className="text-xs text-white/50 mt-2 leading-relaxed font-light">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Minimal Stats Counter Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 p-8 rounded-3xl bg-[#111] border border-white/10 text-center">
        <div>
          <div className="text-3xl sm:text-5xl font-display font-light text-white">
            {COMPANY_DETAILS.stats.carsInFleet}
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-yellow-500 font-bold mt-2 block">
            Luxury & 4x4 Fleet
          </span>
        </div>

        <div>
          <div className="text-3xl sm:text-5xl font-display font-light text-white">
            {COMPANY_DETAILS.stats.happyClients}
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-yellow-500 font-bold mt-2 block">
            VIP Clients Served
          </span>
        </div>

        <div>
          <div className="text-3xl sm:text-5xl font-display font-light text-white">
            {COMPANY_DETAILS.stats.yearsExperience}
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-yellow-500 font-bold mt-2 block">
            Years in Lahore
          </span>
        </div>

        <div>
          <div className="text-3xl sm:text-5xl font-display font-light text-white">
            24/7
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-yellow-500 font-bold mt-2 block">
            Sabzazar Office Open
          </span>
        </div>
      </div>
    </section>
  );
};
