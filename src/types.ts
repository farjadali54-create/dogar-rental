export type CarCategory = 
  | 'all' 
  | 'suv_v8' 
  | 'sedan' 
  | 'wedding' 
  | 'crossover' 
  | 'economy' 
  | 'van';

export interface CarItem {
  id: string;
  name: string;
  brand: string;
  tagline: string;
  category: CarCategory;
  modelYear: string;
  transmission: 'Automatic' | 'Manual';
  fuelType: 'Diesel' | 'Petrol' | 'Hybrid';
  seats: number;
  luggage: number;
  engine: string;
  horsepower: string;
  dailyRatePKR: number;
  weeklyRatePKR: number;
  monthlyRatePKR: number;
  driverAvailable: boolean;
  selfDriveAvailable: boolean;
  featured: boolean;
  badge?: string;
  image3D: string;
  colorOptions: string[];
  specs: {
    fuelAvg: string;
    zeroToHundred: string;
    drivetrain: string;
    acType: string;
    soundSystem: string;
  };
  features: string[];
  recommendedFor: string[];
}

export type Currency = 'PKR' | 'USD' | 'AED' | 'GBP';

export interface BookingFormState {
  carId: string;
  serviceType: 'with_driver' | 'self_drive' | 'wedding_protocol' | 'intercity';
  pickupLocation: string;
  customLocation: string;
  dropoffLocation: string;
  startDate: string;
  pickupTime: string;
  durationDays: number;
  customerName: string;
  customerPhone: string;
  customerCNIC_Passport: string;
  addFloralDecoration: boolean;
  addAirportMeetAndGreet: boolean;
  notes: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  rating: number;
  comment: string;
  carRented: string;
  date: string;
  badge: string;
}
