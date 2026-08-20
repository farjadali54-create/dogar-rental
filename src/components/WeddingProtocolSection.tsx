import React from 'react';
import { 
  Heart, 
  Plane, 
  Crown, 
  CheckCircle, 
  MessageCircle
} from 'lucide-react';
import { COMPANY_DETAILS } from '../data/fleetData';

export const WeddingProtocolSection: React.FC = () => {
  const weddingPackages = [
    {
      title: 'Barat & Walima Bridal Protocol',
      icon: Heart,
      badge: 'Popular Choice',
      desc: 'Spotless luxury sedan or SUV decorated with imported fresh roses, orchids, and ribbons. Uniformed professional chauffeur.',
      cars: 'Hyundai Sonata VIP / Toyota Fortuner Legender / Audi A6',
      inclusions: [
        'Fresh Floral Ribbon & Rose Bonnet Decor included',
        'Suit & Tie Uniformed Protocol Chauffeur',
        'Doorstep Pickup at Salon / House & Event Venue',
        'AC chilled interior with ambient sound system',
      ],
      whatsappMsg: 'I want to inquire about the Barat & Walima Wedding Car Package with Floral Decoration.',
    },
    {
      title: 'VIP Black V8 Protocol Convoy',
      icon: Crown,
      badge: 'High Security',
      desc: 'Impressive motorcade of matching black Toyota Land Cruiser Prados and Fortuners for politicians, high-profile grooms, and delegations.',
      cars: 'Dual Black Prado V8s + Fortuner Escort Fleet',
      inclusions: [
        'Matching Black Tinted Protocol Vehicles',
        'Synchronized motorcade lead & trail drivers',
        'Route management across Lahore (Canal Road, Ring Road, DHA)',
        'Wireless radio communication between convoy drivers',
      ],
      whatsappMsg: 'I want to inquire about the VIP V8 Black Protocol Convoy for an upcoming event in Lahore.',
    },
    {
      title: 'Airport VIP Meet & Greet',
      icon: Plane,
      badge: 'Corporate & Overseas',
      desc: 'Seamless airport transfer from Allama Iqbal International Airport terminal to DHA, Gulberg, Bahria Town or any Lahore location.',
      cars: 'Corolla Altis Grande / Civic RS / Fortuner',
      inclusions: [
        'Terminal Meet & Greet with Name Signboard',
        'Complimentary flight tracking for zero waiting time',
        'Generous luggage trunk handling by chauffeur',
        'Complimentary chilled water bottles & Wi-Fi',
      ],
      whatsappMsg: 'I want to book an Allama Iqbal International Airport Lahore VIP Pickup transfer.',
    },
  ];

  return (
    <section id="wedding-protocol" className="py-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto bg-[#0A0A0A] border-b border-white/10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="text-yellow-500 text-xs font-bold uppercase tracking-[0.3em] mb-3">
            Specialized Occasions
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white leading-tight">
            VIP Protocol & <span className="font-bold italic">Events.</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-white/50 max-w-md font-light">
          From Barat flower-decorated entrances to V8 protocol motorcades and airport VIP pickups in Lahore.
        </p>
      </div>

      {/* Package Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {weddingPackages.map((pkg, idx) => {
          const Icon = pkg.icon;
          return (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-[#111] border border-white/10 hover:border-yellow-500/50 transition-all duration-300 shadow-2xl flex flex-col justify-between group"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-yellow-500">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-yellow-500 uppercase tracking-widest">
                    {pkg.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-yellow-500 transition-colors uppercase tracking-wider">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-white/50 mt-2 leading-relaxed font-light">
                    {pkg.desc}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0A0A0A] border border-white/5 text-xs">
                  <span className="text-[10px] text-white/40 uppercase font-bold tracking-wider block mb-1">Recommended:</span>
                  <span className="font-semibold text-yellow-500">{pkg.cars}</span>
                </div>

                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] block">
                    What's Included:
                  </span>
                  {pkg.inclusions.map((inc, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-white/70">
                      <CheckCircle className="w-3.5 h-3.5 text-yellow-500 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.whatsappRaw}?text=${encodeURIComponent(`Hello Dogar Rent A Car Lahore,\n\n${pkg.whatsappMsg}\n\nPlease share current package rates & floral options.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 px-4 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Book Package on WhatsApp</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
