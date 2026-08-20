import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data/fleetData';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto bg-[#0A0A0A] border-b border-white/10">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="text-yellow-500 text-xs font-bold uppercase tracking-[0.3em] mb-3">
            Client Endorsements
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white leading-tight">
            Trusted by Lahore's <span className="font-bold italic">Elite.</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-white/50 max-w-md font-light">
          Over 12,500 successful journeys across Lahore, Islamabad Motorway, and Northern areas.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.id}
            className="p-8 rounded-3xl bg-[#111] border border-white/10 shadow-2xl flex flex-col justify-between relative overflow-hidden group hover:border-yellow-500/50 transition-all duration-300"
          >
            <Quote className="absolute top-6 right-6 w-10 h-10 text-white/5 pointer-events-none group-hover:text-yellow-500/10 transition-colors" />

            <div className="space-y-4 relative z-10">
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-yellow-500">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-500" />
                ))}
              </div>

              {/* Comment Text */}
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light italic">
                "{t.comment}"
              </p>

              {/* Car Badge */}
              <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-yellow-500 uppercase tracking-widest">
                Rented: {t.carRented}
              </div>
            </div>

            {/* Author Info */}
            <div className="flex items-center gap-3 pt-6 mt-6 border-t border-white/10 relative z-10">
              <img
                src={t.avatar}
                alt={t.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-white/20"
              />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  {t.name}
                  <CheckCircle className="w-3.5 h-3.5 text-yellow-500" />
                </h4>
                <p className="text-[10px] text-white/40 font-light">{t.role} • {t.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

