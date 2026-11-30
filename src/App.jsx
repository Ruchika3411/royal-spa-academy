import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import EbookSection from './components/EbookSection';
import WhyChooseUs from './components/WhyChooseUs';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import UpiPaymentModal from './components/UpiPaymentModal';
import AdminBookingsModal from './components/AdminBookingsModal';
import RazorpaySettingsModal from './components/RazorpaySettingsModal';
import { MessageCircle, Calendar } from 'lucide-react';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [upiModalOpen, setUpiModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [activeServicesTab, setActiveServicesTab] = useState('treatment');

  const [razorpayStatus, setRazorpayStatus] = useState({
    keyId: 'rzp_test_samplekey123',
    isCustomKey: false,
    currency: 'INR',
    upiId: 'royalspaacademy@upi',
  });

  useEffect(() => {
    fetch('/api/config')
      .then(res => res.json())
      .then(data => {
        setRazorpayStatus({
          keyId: data.keyId,
          isCustomKey: data.isCustomKey,
          currency: data.currency || 'INR',
          upiId: data.upiId || 'royalspaacademy@upi',
        });
      })
      .catch(err => {
        console.warn('Could not load backend config:', err);
      });
  }, []);

  const handleOpenUpi = () => {
    setSelectedServiceId('massage-ebook-guide');
    setBookingModalOpen(true);
  };

  const handleOpenBooking = (serviceId = null) => {
    setSelectedServiceId(serviceId || 'massage-ebook-guide');
    setBookingModalOpen(true);
  };

  const handleSelectTabFromNav = (tabName) => {
    setActiveServicesTab(tabName);
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 font-sans">
      {/* Navigation */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        onOpenUpi={handleOpenUpi}
        onOpenAdmin={() => setAdminModalOpen(true)}
        onOpenSettings={() => setSettingsModalOpen(true)}
        razorpayStatus={razorpayStatus}
        onSelectTab={handleSelectTabFromNav}
      />

      {/* Main Content */}
      <main className="flex-1">
        <Hero onOpenBooking={handleOpenBooking} onOpenUpi={handleOpenUpi} />
        {/* Career E-Book Section (Replaces Treatments as Primary Feature) */}
        <EbookSection onOpenBooking={handleOpenBooking} onOpenUpi={handleOpenUpi} />
        {/* Academy Courses Section */}
        <ServicesSection onOpenBooking={handleOpenBooking} />
        <WhyChooseUs />
      </main>

      {/* Simple Footer with Contact & FAQs */}
      <Footer onOpenBooking={handleOpenBooking} onOpenUpi={handleOpenUpi} />

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2.5">
        <button
          onClick={handleOpenUpi}
          className="w-14 h-14 rounded-full bg-amber-700 hover:bg-amber-800 text-white shadow-xl flex flex-col items-center justify-center transition-transform hover:scale-105 cursor-pointer border-2 border-white"
          title="Buy E-Book (₹199 via UPI / GPay)"
        >
          <span className="font-extrabold text-sm leading-none">₹199</span>
          <span className="text-[9px] uppercase font-bold tracking-tighter">E-Book</span>
        </button>
      </div>

      {/* Direct UPI Modal for GPay, PhonePe, Paytm */}
      <UpiPaymentModal
        isOpen={upiModalOpen}
        onClose={() => setUpiModalOpen(false)}
        amount={199}
        customUpiId={razorpayStatus?.upiId || 'royalspaacademy@upi'}
      />

      {/* Booking Modal with Razorpay Checkout */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialServiceId={selectedServiceId}
      />

      {/* Admin Bookings Log */}
      <AdminBookingsModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
      />

      {/* Razorpay Settings Modal */}
      <RazorpaySettingsModal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        currentConfig={razorpayStatus}
        onSaveConfig={(updated) => setRazorpayStatus(updated)}
      />
    </div>
  );
}
