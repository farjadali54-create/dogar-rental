import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero3DStage } from './components/Hero3DStage';
import { QuickSearchFilter } from './components/QuickSearchFilter';
import { FleetGrid } from './components/FleetGrid';
import { WeddingProtocolSection } from './components/WeddingProtocolSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { RentalTermsFAQ } from './components/RentalTermsFAQ';
import { LocationContactSection } from './components/LocationContactSection';
import { Footer } from './components/Footer';
import { CarDetailModal } from './components/CarDetailModal';
import { BookingModal } from './components/BookingModal';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Currency, CarItem } from './types';
import { FLEET_CARS } from './data/fleetData';

export default function App() {
  const [currency, setCurrency] = useState<Currency>('PKR');
  const [selectedCarForDetail, setSelectedCarForDetail] = useState<CarItem | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingCarId, setBookingCarId] = useState<string>(FLEET_CARS[0].id);

  const handleOpenBooking = (carId?: string) => {
    if (carId) {
      setBookingCarId(carId);
    }
    setBookingModalOpen(true);
  };

  const handleSelectCarDetail = (car: CarItem) => {
    setSelectedCarForDetail(car);
  };

  return (
    <div className="min-h-screen bg-[#08090a] text-neutral-100 selection:bg-amber-500 selection:text-black flex flex-col justify-between relative">
      {/* Navigation Header */}
      <Header
        currentCurrency={currency}
        onCurrencyChange={setCurrency}
        onOpenBooking={handleOpenBooking}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Interactive 3D Hero Car Turntable */}
        <Hero3DStage
          currentCurrency={currency}
          onOpenBooking={handleOpenBooking}
          onSelectCarDetail={handleSelectCarDetail}
        />

        {/* 2. Quick Search & Fare Estimator */}
        <QuickSearchFilter
          currentCurrency={currency}
        />

        {/* 3. Interactive Fleet Grid with 3D Card Depth */}
        <FleetGrid
          currentCurrency={currency}
          onSelectCarDetail={handleSelectCarDetail}
          onOpenBooking={handleOpenBooking}
        />

        {/* 4. Wedding & VIP Protocol Showcase */}
        <WeddingProtocolSection />

        {/* 5. Why Choose Dogar Standard */}
        <WhyChooseUs />

        {/* 6. Customer Testimonials */}
        <Testimonials />

        {/* 7. Rental Terms & FAQ */}
        <RentalTermsFAQ />

        {/* 8. Official Sabzazar Location, Map, Instagram, Facebook & Contact */}
        <LocationContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Quick Booking Bar */}
      <MobileStickyBar onOpenBooking={() => handleOpenBooking()} />

      {/* 3D Technical Inspection Modal */}
      <CarDetailModal
        car={selectedCarForDetail}
        onClose={() => setSelectedCarForDetail(null)}
        currentCurrency={currency}
        onOpenBooking={handleOpenBooking}
      />

      {/* Full Booking Customization Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preselectedCarId={bookingCarId}
        currentCurrency={currency}
      />
    </div>
  );
}
