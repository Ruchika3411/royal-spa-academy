import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import EbookSection from './components/EbookSection';
import WhyChooseUs from './components/WhyChooseUs';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import ControlDeskPage from './components/ControlDeskPage';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState(null);

  const [razorpayStatus, setRazorpayStatus] = useState({
    keyId: 'rzp_test_samplekey123',
    isCustomKey: false,
    currency: 'INR',
    adminTitle: 'Royal Control Desk',
    adminPath: '/rsa-control-desk',
  });

  useEffect(() => {
    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        setRazorpayStatus({
          keyId: data.keyId,
          isCustomKey: data.isCustomKey,
          currency: data.currency || 'INR',
          adminTitle: data.adminTitle || 'Royal Control Desk',
          adminPath: data.adminPath || '/rsa-control-desk',
        });
      })
      .catch((err) => {
        console.warn('Could not load backend config:', err);
      });
  }, []);

  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const configuredAdminPath = (razorpayStatus.adminPath || '/rsa-control-desk').replace(/\/+$/, '');

  // Dedicated protected route for Custom Admin Panel (with 2FA + DB + Diagnostics)
  if (currentPath === configuredAdminPath || currentPath === '/rsa-control-desk') {
    return <ControlDeskPage adminTitle={razorpayStatus.adminTitle} />;
  }

  const handleOpenUpi = () => {
    setSelectedServiceId('massage-ebook-guide');
    setBookingModalOpen(true);
  };

  const handleOpenBooking = (serviceId = null) => {
    setSelectedServiceId(serviceId || 'massage-ebook-guide');
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 font-sans">
      {/* Navigation */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        onOpenUpi={handleOpenUpi}
        razorpayStatus={razorpayStatus}
      />

      {/* Main Content */}
      <main className="flex-1">
        <Hero onOpenBooking={handleOpenBooking} onOpenUpi={handleOpenUpi} />
        {/* Career E-Book Section */}
        <EbookSection onOpenBooking={handleOpenBooking} onOpenUpi={handleOpenUpi} />
        {/* Academy Courses Section */}
        <ServicesSection onOpenBooking={handleOpenBooking} />
        <WhyChooseUs />
      </main>

      {/* Footer with Policies, FAQs & Contact */}
      <Footer onOpenBooking={handleOpenBooking} onOpenUpi={handleOpenUpi} />

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2.5">
        <button
          onClick={handleOpenUpi}
          className="w-14 h-14 rounded-full bg-amber-700 hover:bg-amber-800 text-white shadow-xl flex flex-col items-center justify-center transition-transform hover:scale-105 cursor-pointer border-2 border-white"
          title="Buy E-Book (₹199 via Razorpay)"
        >
          <span className="font-extrabold text-sm leading-none">₹199</span>
          <span className="text-[9px] uppercase font-bold tracking-tighter">E-Book</span>
        </button>
      </div>

      {/* Booking Modal with Razorpay Checkout */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialServiceId={selectedServiceId}
      />
    </div>
  );
}
