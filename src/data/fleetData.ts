import fortunerImg from '../assets/images/pak_fortuner_3d_1787193685745.jpg';
import pradoImg from '../assets/images/pak_prado_3d_1787193698480.jpg';
import civicImg from '../assets/images/pak_civic_3d_1787193708148.jpg';
import grandeImg from '../assets/images/pak_grande_3d_1787193718174.jpg';
import sonataImg from '../assets/images/pak_sonata_3d_1787193729919.jpg';
import sportageImg from '../assets/images/pak_sportage_3d_1787193741054.jpg';
import { CarItem, TestimonialItem, Currency } from '../types';

export const FLEET_CARS: CarItem[] = [
  {
    id: 'fortuner-legender',
    name: 'Toyota Fortuner Legender 4x4',
    brand: 'Toyota',
    tagline: 'The Undisputed King of Pakistan Roads & VIP Protocol',
    category: 'suv_v8',
    modelYear: '2024 Model',
    transmission: 'Automatic',
    fuelType: 'Diesel',
    seats: 7,
    luggage: 5,
    engine: '2.8L 1GD-FTV Turbo Diesel',
    horsepower: '201 HP @ 500 Nm Torque',
    dailyRatePKR: 28000,
    weeklyRatePKR: 180000,
    monthlyRatePKR: 650000,
    driverAvailable: true,
    selfDriveAvailable: true,
    featured: true,
    badge: '👑 #1 Most Booked VIP SUV',
    image3D: fortunerImg,
    colorOptions: ['Pearl White', 'Super Black', 'Silver Metallic'],
    specs: {
      fuelAvg: '10-12 km/L',
      zeroToHundred: '9.8s',
      drivetrain: '4WD with Diff Lock',
      acType: 'Dual Zone Climate Control + Rear Vents',
      soundSystem: '11-Speaker JBL Premium Audio',
    },
    features: [
      'Bi-Beam LED Projector Headlamps',
      'Dual Zone Digital AC with Chilled Console',
      'Leather Heated & Ventilated Seats',
      '360° Panoramic View Cameras',
      'Drive Modes: Eco, Normal, Sport',
      'Power Tailgate with Kick Sensor',
    ],
    recommendedFor: ['VIP Protocol & Escort', 'Luxury Barat Wedding Car', 'Northern Areas (Hunza/Skardu)', 'Business Executives'],
  },
  {
    id: 'prado-tx-v8',
    name: 'Toyota Land Cruiser Prado V8 TX-L',
    brand: 'Toyota',
    tagline: 'Pure Pakistani Elite Class, Prestige & Supreme Comfort',
    category: 'suv_v8',
    modelYear: '2024 Edition',
    transmission: 'Automatic',
    fuelType: 'Diesel',
    seats: 7,
    luggage: 6,
    engine: '3.0L D-4D Turbocharged',
    horsepower: '240 HP Multi-Terrain',
    dailyRatePKR: 35000,
    weeklyRatePKR: 225000,
    monthlyRatePKR: 820000,
    driverAvailable: true,
    selfDriveAvailable: false,
    featured: true,
    badge: '⭐ Official VIP Protocol Spec',
    image3D: pradoImg,
    colorOptions: ['Jet Black', 'Pure Pearl White'],
    specs: {
      fuelAvg: '8-10 km/L',
      zeroToHundred: '9.2s',
      drivetrain: 'Full-Time 4WD Kinetic Suspension',
      acType: 'Triple-Zone Independent Climate',
      soundSystem: 'Mark Levinson Surround Cinema',
    },
    features: [
      'Sunroof with Sunshade',
      'Air Suspension with Height Control',
      'Cool Box Mini Fridge in Armrest',
      'Rear Entertainment Screens for VIPs',
      'Bullet-Resistant Glass Ready (On Request)',
      'Uniformed Protocol Chauffeur Included',
    ],
    recommendedFor: ['High-Profile Weddings', 'Delegations & Ministers', 'Lahore Airport VIP Pickup', 'Diplomatic Security Escorts'],
  },
  {
    id: 'civic-rs-turbo',
    name: 'Honda Civic RS Turbo 1.5L',
    brand: 'Honda',
    tagline: 'Aggressive Aerodynamics, Turbo Boost & High-Tech Cockpit',
    category: 'sedan',
    modelYear: '2024 Generation 11',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    luggage: 3,
    engine: '1.5L VTEC Turbocharged',
    horsepower: '180 HP @ 240 Nm',
    dailyRatePKR: 16000,
    weeklyRatePKR: 98000,
    monthlyRatePKR: 340000,
    driverAvailable: true,
    selfDriveAvailable: true,
    featured: true,
    badge: '🔥 Turbo Sport Sedan',
    image3D: civicImg,
    colorOptions: ['Sonic Gray Pearl', 'Taffeta White', 'Crystal Black'],
    specs: {
      fuelAvg: '12-14 km/L',
      zeroToHundred: '7.8s',
      drivetrain: 'Front-Wheel Drive Sport Tuned',
      acType: 'Dual Automatic AC with Honeycomb Vents',
      soundSystem: 'Bose 12-Speaker Premium Sound',
    },
    features: [
      'Honda SENSING® Driver Assist Safety',
      'Electric Sunroof with Tilt',
      'Apple CarPlay & Wireless Android Auto',
      'Red Contrast Stitched Suede Leather',
      'Sport Dual Exhaust Finishers',
      'Ambient LED Interior Lighting',
    ],
    recommendedFor: ['Young Groom / Groom’s Squad', 'Lahore City Night Tours', 'Self-Drive Long Weekends', 'Executive Corporate Travel'],
  },
  {
    id: 'corolla-altis-grande',
    name: 'Toyota Corolla Altis Grande 1.8',
    brand: 'Toyota',
    tagline: 'Pakistan’s Most Reliable, Comfortable & Luxurious Daily Cruiser',
    category: 'sedan',
    modelYear: '2024 Facelift',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    luggage: 4,
    engine: '1.8L Dual VVT-i 2ZR-FE',
    horsepower: '138 HP CVT-i 7-Speed',
    dailyRatePKR: 11000,
    weeklyRatePKR: 70000,
    monthlyRatePKR: 240000,
    driverAvailable: true,
    selfDriveAvailable: true,
    featured: true,
    badge: '💎 Best Value Executive Choice',
    image3D: grandeImg,
    colorOptions: ['Super White', 'Graphite Grey', 'Attitude Black'],
    specs: {
      fuelAvg: '13-15 km/L',
      zeroToHundred: '9.9s',
      drivetrain: 'Front-Wheel Drive',
      acType: 'Digital Auto Climate Control',
      soundSystem: '9-inch In-Dash Android Display',
    },
    features: [
      'Sunroof & Paddle Shifters',
      'Beige Luxury Leather Upholstery',
      'Rear Reclining Soft Cushion Seats',
      'Cruise Control & Push Start',
      'Spacious Trunk for Airport Luggage',
      'Super Silent Suspension on Lahore Roads',
    ],
    recommendedFor: ['Family Functions & Mehndi', 'Lahore to Islamabad Motorway', 'Overseas Pakistanis Vacation', 'Daily City Chauffeur'],
  },
  {
    id: 'hyundai-sonata-vip',
    name: 'Hyundai Sonata 2.5 Executive',
    brand: 'Hyundai',
    tagline: 'European Luxury Silhouette, Panoramic Glass Roof & VIP Lounge',
    category: 'wedding',
    modelYear: '2024 Edition',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    luggage: 4,
    engine: '2.5L Smartstream MPi Engine',
    horsepower: '180 HP 6-Speed Auto',
    dailyRatePKR: 22000,
    weeklyRatePKR: 140000,
    monthlyRatePKR: 490000,
    driverAvailable: true,
    selfDriveAvailable: true,
    featured: true,
    badge: '💐 Prime Wedding & VIP Choice',
    image3D: sonataImg,
    colorOptions: ['Midnight Black', 'Oxford Blue', 'Diamond White'],
    specs: {
      fuelAvg: '11-13 km/L',
      zeroToHundred: '8.7s',
      drivetrain: 'Front-Wheel Drive Luxury D-Segment',
      acType: 'Dual Zone Auto AC + Wireless Charger',
      soundSystem: 'High-Fidelity Concert Sound',
    },
    features: [
      'Full Panoramic Sunroof',
      'Wireless Phone Charging Pad',
      '12.3-inch Full Digital Virtual Cockpit',
      'Nappa Camel Brown Leather Interior',
      'Heated Seats & Rear Window Curtains',
      'Custom Fresh Flower Wedding Deco Ready',
    ],
    recommendedFor: ['Luxury Wedding Entry (Barat/Walima)', 'CEO & Chairman Transfers', 'DHA Lahore Red Carpet Events', 'Five Star Hotel Protocols'],
  },
  {
    id: 'kia-sportage-awd',
    name: 'Kia Sportage AWD Luxury Crossover',
    brand: 'Kia',
    tagline: 'High Ground Clearance, Panoramic Sky View & Smooth All-Weather Drive',
    category: 'crossover',
    modelYear: '2024 Model',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    luggage: 4,
    engine: '2.0L Nu MPI All-Wheel Drive',
    horsepower: '155 HP Dynamax AWD',
    dailyRatePKR: 15000,
    weeklyRatePKR: 95000,
    monthlyRatePKR: 320000,
    driverAvailable: true,
    selfDriveAvailable: true,
    featured: false,
    badge: '🌟 Smooth All-Weather SUV',
    image3D: sportageImg,
    colorOptions: ['Mercury Blue', 'Clear White', 'Panthera Metal'],
    specs: {
      fuelAvg: '11-13 km/L',
      zeroToHundred: '10.2s',
      drivetrain: 'Dynamax Intelligent All-Wheel Drive',
      acType: 'Dual Climate Control + Auto Defogger',
      soundSystem: 'Touchscreen Apple Carplay / Android Auto',
    },
    features: [
      'Panoramic Sky Sunroof',
      'Smart Electronic Tailgate',
      'Electronic Parking Brake with Auto Hold',
      'Hill Start Assist & Downhill Brake Control',
      'Full Leather Power Seats with Lumbar',
      'Spacious Rear Legroom',
    ],
    recommendedFor: ['Family Vacations to Murree / Nathia Gali', 'Corporate Site Visits', 'Lahore Intercity Road Trips', 'Daily Luxury Commute'],
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: '1',
    name: 'Malik Hamza Shahzad',
    role: 'Managing Director, Textile Group',
    location: 'Gulberg III, Lahore',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    comment: 'Booked 2 Fortuner Legenders and 1 Prado for my younger brother’s wedding in Lahore with floral decoration. The cars arrived 30 mins before time in spotless showroom condition. The chauffeurs were dressed in proper black suits and very courteous. Dogar Rent A Car is genuinely the most professional in Lahore!',
    carRented: 'Toyota Fortuner & Prado V8 Fleet',
    date: 'August 2026',
    badge: 'Verified Wedding Client'
  },
  {
    id: '2',
    name: 'Dr. Tariq Mahmood (Overseas Pakistani)',
    role: 'Consultant Cardiologist',
    location: 'Manchester, UK / Sabzazar Lahore',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    comment: 'Whenever I visit Lahore from the UK, I only rent from Dogar Rent A Car Sabzazar. They handed over a brand new 2024 Civic RS right at Allama Iqbal Airport terminal. Zero hassle, instant WhatsApp booking on 03000500067, crystal clear paperwork. 10/10 recommended!',
    carRented: 'Honda Civic RS Turbo',
    date: 'July 2026',
    badge: 'Overseas UK Client'
  },
  {
    id: '3',
    name: 'Chaudhry Bilal Gujjar',
    role: 'Real Estate Developer',
    location: 'DHA Phase 6, Lahore',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    comment: 'Took a Prado V8 for a 5-day tour to Skardu and Hunza. The vehicle handled treacherous mountain roads like a breeze. Excellent mechanical condition and smooth AC throughout. Their head office in Sabzazar gave us complete support.',
    carRented: 'Toyota Prado TX-L 4x4',
    date: 'June 2026',
    badge: 'Northern Tour Explorer'
  }
];

export const COMPANY_DETAILS = {
  name: 'DOGAR RENT A CAR',
  tagline: 'Lahore’s Premier Luxury & Executive Car Rental Service',
  phone: '03000500067',
  phoneDisplay: '0300 0500067',
  phoneInternational: '+92 300 0500067',
  whatsappRaw: '923000500067',
  whatsappUrl: 'https://wa.me/923000500067',
  instagram: '@dogar_rent_acar',
  instagramUrl: 'https://instagram.com/dogar_rent_acar',
  facebook: 'Dogar Rental',
  facebookUrl: 'https://facebook.com/DogarRental',
  email: 'info@dogarrentacar.pk',
  address: 'B, 98- B Main Boulevard Sabzazar, B Block Block B Sabzazar Housing Scheme Phase 1 & 2 Lahore, 54600, Pakistan',
  shortAddress: '98-B Main Blvd, Block B Sabzazar Phase 1 & 2, Lahore',
  city: 'Lahore, Punjab, Pakistan',
  postalCode: '54600',
  operatingHours: '24 Hours / 7 Days a Week (Always Open)',
  stats: {
    carsInFleet: '65+',
    happyClients: '12,500+',
    yearsExperience: '14+ Years',
    lahoreBranches: 'Sabzazar HQ & Airport Desk'
  }
};

export const CURRENCY_RATES: Record<Currency, { symbol: string; rate: number; label: string }> = {
  PKR: { symbol: '₨', rate: 1, label: 'PKR (Pakistani Rupee)' },
  USD: { symbol: '$', rate: 1 / 280, label: 'USD (US Dollar)' },
  AED: { symbol: 'AED ', rate: 1 / 76.5, label: 'AED (UAE Dirham)' },
  GBP: { symbol: '£', rate: 1 / 360, label: 'GBP (British Pound)' },
};

export function formatPrice(amountInPKR: number, currency: Currency = 'PKR'): string {
  const info = CURRENCY_RATES[currency];
  const converted = Math.round(amountInPKR * info.rate);
  if (currency === 'PKR') {
    return `₨ ${amountInPKR.toLocaleString('en-PK')}`;
  }
  return `${info.symbol}${converted.toLocaleString('en-US')}`;
}

export function generateWhatsAppLink(
  carName?: string,
  serviceType?: string,
  days?: number,
  location?: string,
  customMsg?: string
): string {
  let message = `Hello Dogar Rent A Car Lahore,\n\nI would like to inquire about booking a luxury car rental:\n`;
  if (carName) message += `🚗 Vehicle: ${carName}\n`;
  if (serviceType) message += `👔 Service: ${serviceType}\n`;
  if (days) message += `📅 Duration: ${days} Day(s)\n`;
  if (location) message += `📍 Pickup Location: ${location}\n`;
  if (customMsg) message += `\nAdditional Notes: ${customMsg}\n`;
  message += `\nPlease share current availability, terms & best rate. Thank you!`;
  
  return `https://wa.me/923000500067?text=${encodeURIComponent(message)}`;
}
