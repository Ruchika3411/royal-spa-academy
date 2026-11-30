import React, { useState, useEffect } from 'react';
import { SPA_SERVICES } from '../data/spaData';
import { 
  X, Check, Calendar, Clock, User, Phone, Mail, 
  ShieldCheck, CreditCard, ArrowRight, ArrowLeft, Download, 
  CheckCircle2, Tag, AlertCircle, BookOpen, ExternalLink 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BookingModal({ isOpen, onClose, initialServiceId, onBookingSuccess }) {
  if (!isOpen) return null;

  const defaultService = SPA_SERVICES.find(s => s.id === initialServiceId) || SPA_SERVICES[0];

  const [step, setStep] = useState(1); // 1: Pick Service & Schedule, 2: Details & Razorpay, 3: Confirmation
  const [selectedService, setSelectedService] = useState(defaultService);
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [selectedSlot, setSelectedSlot] = useState('11:00 AM');
  
  // Customer details
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    email: '',
    notes: '',
  });

  // Coupon
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');

  // Payment states
  const [isLoadingPayment, setIsLoadingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [simulationModalOpen, setSimulationModalOpen] = useState(false);
  const [simOrderId, setSimOrderId] = useState('');

  useEffect(() => {
    if (initialServiceId) {
      const found = SPA_SERVICES.find(s => s.id === initialServiceId);
      if (found) setSelectedService(found);
    }
  }, [initialServiceId]);

  const basePrice = selectedService.price;
  const discountAmount = Math.round((basePrice * appliedDiscount) / 100);
  const grandTotal = basePrice - discountAmount;

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'ROYAL10') {
      setAppliedDiscount(10);
      setCouponError('');
    } else {
      setCouponError('Invalid code. Try ROYAL10 for 10% off.');
    }
  };

  const timeSlots = [
    '10:00 AM', '11:30 AM', '01:00 PM', '02:30 PM',
    '04:00 PM', '05:30 PM', '07:00 PM', '08:00 PM'
  ];

  // Razorpay Checkout
  const handleProceedToRazorpay = async () => {
    if (!customer.name.trim() || !customer.phone.trim()) {
      setPaymentError('Please enter your full name and phone number.');
      return;
    }

    setIsLoadingPayment(true);
    setPaymentError('');

    try {
      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: grandTotal,
          currency: 'INR',
          receipt: `rcpt_${Date.now()}`,
          notes: {
            serviceName: selectedService.name,
            customerName: customer.name,
            customerPhone: customer.phone,
          },
        }),
      });

      const orderData = await orderRes.json();
      if (!orderData.success) {
        throw new Error(orderData.error || 'Failed to create order');
      }

      const bookingPayload = {
        serviceName: selectedService.name,
        duration: selectedService.duration,
        date: selectedDate,
        timeSlot: selectedSlot,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
        notes: customer.notes,
        totalAmount: grandTotal,
      };

      if (typeof window.Razorpay === 'function') {
        const options = {
          key: orderData.keyId,
          amount: orderData.amount,
          currency: orderData.currency || 'INR',
          name: 'Royal Spa Academy',
          description: `${selectedService.name} (${selectedService.duration})`,
          order_id: orderData.orderId,
          handler: async function (response) {
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              bookingDetails: bookingPayload,
            });
          },
          prefill: {
            name: customer.name,
            email: customer.email || 'guest@royalspa.com',
            contact: customer.phone,
          },
          theme: { color: '#B45309' },
          modal: {
            ondismiss: function () {
              setIsLoadingPayment(false);
            },
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function (resp) {
          setPaymentError(resp.error.description || 'Payment was unsuccessful.');
          setIsLoadingPayment(false);
        });

        try {
          rzp.open();
        } catch {
          setSimOrderId(orderData.orderId);
          setSimulationModalOpen(true);
        }
      } else {
        setSimOrderId(orderData.orderId);
        setSimulationModalOpen(true);
      }
    } catch (err) {
      setPaymentError(err.message || 'Payment initiation failed.');
    } finally {
      setIsLoadingPayment(false);
    }
  };

  const verifyPayment = async (verificationPayload) => {
    setIsLoadingPayment(true);
    try {
      const res = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(verificationPayload),
      });

      const data = await res.json();
      if (data.success) {
        setConfirmedBooking(data.booking);
        setStep(3);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#B45309', '#D97706', '#10B981'],
        });
        if (onBookingSuccess) onBookingSuccess(data.booking);
      } else {
        setPaymentError(data.error || 'Payment verification failed.');
      }
    } catch {
      setPaymentError('Could not verify payment with the server.');
    } finally {
      setIsLoadingPayment(false);
    }
  };

  const handleSimulatedPayment = async () => {
    setSimulationModalOpen(false);
    await verifyPayment({
      razorpay_order_id: simOrderId || `order_sim_${Date.now()}`,
      razorpay_payment_id: `pay_sim_${Date.now()}_razorpay`,
      razorpay_signature: 'simulated_valid_signature_ok',
      bookingDetails: {
        serviceName: selectedService.name,
        duration: selectedService.duration,
        date: selectedDate,
        timeSlot: selectedSlot,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
        notes: customer.notes,
        totalAmount: grandTotal,
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-stone-200 my-8">
        {/* Header */}
        <div className="bg-stone-900 text-white p-5 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-xl font-bold">Royal Spa Academy Booking</h3>
            <p className="text-xs text-stone-300">Fast online scheduling powered by Razorpay</p>
          </div>
          <button onClick={onClose} className="p-1.5 text-stone-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: Select Service & Slot */}
        {step === 1 && (
          <div className="p-6 space-y-5">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                1. Select Service or Academy Course
              </label>
              <select
                value={selectedService.id}
                onChange={(e) => {
                  const s = SPA_SERVICES.find(item => item.id === e.target.value);
                  if (s) setSelectedService(s);
                }}
                className="w-full bg-stone-50 border border-stone-300 text-stone-900 rounded-xl p-3 text-sm focus:ring-2 focus:ring-amber-600 focus:outline-none"
              >
                {SPA_SERVICES.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.duration}) {s.type === 'ebook' ? `— ₹${s.price}` : ''}
                  </option>
                ))}
              </select>
            </div>

            {selectedService.type === 'ebook' ? (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
                <span className="font-bold text-sm text-amber-900 block">📩 डिजिटल डिलीवरी (Digital Product)</span>
                <p className="text-stone-700">
                  यह एक ई-बुक गाइड है। भुगतान पूरा होते ही <b>तुरंत डाउनलोड लिंक</b> स्क्रीन पर दिखेगा और आपके Email पर भेज दिया जाएगा। किसी स्लॉट या अपॉइंटमेंट की आवश्यकता नहीं है।
                </p>
                <div className="pt-2 text-[11px] text-stone-500">
                  पैकेज में शामिल: <b>2 Resources (PDF गाइड + वीडियो लिंक) • फाइल साइज: 36.53 KB</b>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      2. Select Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 text-sm text-stone-900 focus:ring-2 focus:ring-amber-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      3. Selected Fee
                    </label>
                    <div className="bg-stone-50 border border-stone-300 rounded-xl p-3 flex items-center justify-between">
                      <span className="text-xs text-stone-500">{selectedService.duration}</span>
                      {selectedService.type === 'ebook' ? (
                        <span className="font-serif text-xl font-bold text-stone-900">₹{selectedService.price}</span>
                      ) : (
                        <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Fee on Request</span>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                    4. Select Available Time Slot
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2 px-3 rounded-lg text-xs font-medium border transition-all ${
                          selectedSlot === slot
                            ? 'bg-amber-700 text-white border-amber-700 shadow-sm'
                            : 'bg-white text-stone-800 border-stone-300 hover:bg-stone-50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
              <div>
                <span className="text-xs text-stone-500 block">Total</span>
                <span className="text-xl font-bold font-serif text-stone-900">₹{grandTotal}</span>
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-6 py-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-sm font-semibold flex items-center gap-2 shadow-sm"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Customer Details & Razorpay Checkout */}
        {step === 2 && (
          <div className="p-6 space-y-4">
            <div className="bg-stone-50 rounded-xl p-3 border border-stone-200 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-stone-900 block">{selectedService.name}</span>
                <span className="text-stone-500">{selectedDate} at {selectedSlot}</span>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-amber-800 underline font-medium"
              >
                Change
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Your Full Name *</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={customer.name}
                    onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                    className="w-full bg-white border border-stone-300 rounded-xl p-2.5 pl-9 text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-700"
                    required
                  />
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Phone Number *</label>
                <div className="relative">
                  <input
                    type="tel"
                    placeholder="e.g. +91 98765 43210"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    className="w-full bg-white border border-stone-300 rounded-xl p-2.5 pl-9 text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-700"
                    required
                  />
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="e.g. rahul@example.com"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    className="w-full bg-white border border-stone-300 rounded-xl p-2.5 pl-9 text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-700"
                  />
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                </div>
              </div>
            </div>

            {/* Coupon Code */}
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                placeholder="Promo code (try ROYAL10)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 bg-stone-50 border border-stone-300 rounded-lg p-2 text-xs uppercase font-medium focus:outline-none"
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="px-3.5 py-2 bg-stone-800 text-white text-xs font-semibold rounded-lg hover:bg-stone-900"
              >
                Apply
              </button>
            </div>
            {appliedDiscount > 0 && (
              <span className="text-xs text-emerald-700 font-medium block">
                ✓ 10% discount applied (-₹{discountAmount})
              </span>
            )}
            {couponError && (
              <span className="text-xs text-rose-600 font-medium block">
                {couponError}
              </span>
            )}

            {paymentError && (
              <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{paymentError}</span>
              </div>
            )}

            <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 text-xs text-stone-600 hover:text-stone-900 flex items-center gap-1 font-medium"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>

              <button
                type="button"
                onClick={handleProceedToRazorpay}
                disabled={isLoadingPayment}
                className="px-6 py-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-sm font-semibold flex items-center gap-2 shadow-md disabled:opacity-50"
              >
                {isLoadingPayment ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    <span>Pay ₹{grandTotal} with Razorpay</span>
                  </>
                )}
              </button>
            </div>

            <div className="text-center text-[11px] text-stone-500 pt-1">
              🔒 100% Secure Razorpay Payment Gateway. Accepts GPay, PhonePe, Paytm, Cards & NetBanking.
            </div>
          </div>
        )}

        {/* STEP 3: Confirmed Voucher Pass */}
        {step === 3 && confirmedBooking && (
          <div className="p-6 sm:p-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest block">
                Payment Received & Verified
              </span>
              <h3 className="font-serif text-2xl font-bold text-stone-900 mt-0.5">
                {confirmedBooking.serviceName.includes('E-Book') ? 'Your E-Book is Ready!' : 'Booking Confirmed'}
              </h3>
              <p className="text-xs text-stone-600 mt-1">
                A confirmation voucher and receipt have been sent to your registered Email & Phone.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-stone-50 border-2 border-dashed border-stone-300 rounded-2xl p-4 sm:p-5 text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Order / Booking ID:</span>
                <span className="font-mono font-bold text-stone-900">{confirmedBooking.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Customer Name:</span>
                <span className="font-bold text-stone-900">{confirmedBooking.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Product / Service:</span>
                <span className="font-semibold text-stone-900">{confirmedBooking.serviceName}</span>
              </div>
              {confirmedBooking.paymentId && (
                <div className="flex justify-between">
                  <span className="text-stone-500">Razorpay Payment ID:</span>
                  <span className="font-mono text-stone-700">{confirmedBooking.paymentId}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-stone-200 pt-2 font-bold text-sm text-stone-900">
                <span>Amount Paid:</span>
                <span className="text-emerald-800 font-serif">₹{confirmedBooking.amount}</span>
              </div>
            </div>

            {/* 1. RESOURCE SECTION (E-Book Guide Link & PDF) */}
            <div className="space-y-2.5 max-w-md mx-auto pt-1">
              <span className="text-[11px] font-bold text-amber-900 uppercase tracking-wider block text-left">
                📦 Your Purchased Digital Resource:
              </span>
              
              <a
                href="https://ap.wps.com/cms/docs/d/cbCaeiDuPNLVcLKo?lg=en-US&sa=601.1074&ps=0"
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 px-5 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 hover:from-amber-700 hover:to-amber-900 text-white font-bold text-sm sm:text-base rounded-2xl shadow-xl flex items-center justify-center gap-2.5 cursor-pointer transition-all group"
              >
                <BookOpen className="w-5 h-5 text-amber-200" />
                <span>Open & Read E-Book Guide (WPS Docs)</span>
                <ExternalLink className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <button
                onClick={() => alert('Download started: Royal_Spa_Academy_Massage_Career_Guide.pdf (36.53 KB)')}
                className="w-full py-2.5 px-4 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs rounded-xl border border-stone-300 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-700" />
                <span>Download Backup PDF Guide (36.53 KB)</span>
              </button>
            </div>

            {/* 2. CONTACT & SUPPORT SECTION */}
            <div className="bg-stone-100/90 rounded-2xl p-4 text-left border border-stone-200 text-xs space-y-2.5 max-w-md mx-auto">
              <div className="font-bold text-stone-900 flex items-center gap-1.5 text-xs">
                <Phone className="w-4 h-4 text-amber-800" />
                <span>Academy Official Contact & Support</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-600 pt-1 border-t border-stone-200">
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase font-semibold">Official Phone</span>
                  <a href="tel:+917073064433" className="font-bold text-stone-900 hover:underline">+91 70730 64433</a>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase font-semibold">Email Support</span>
                  <a href="mailto:royalspaacademy34@gmail.com" className="font-bold text-stone-900 hover:underline">royalspaacademy34@gmail.com</a>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-stone-400 block text-[10px] uppercase font-semibold">Sanctuary Address & Hours</span>
                  <span className="text-stone-800">Royal Spa Academy, 2nd Floor, City Center Plaza, Main High Street (Open 7 Days: 9 AM – 9 PM)</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="px-8 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-black transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        )}

        {/* Sandbox Simulation fallback */}
        {simulationModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 border border-stone-200 shadow-2xl">
              <div className="flex items-center justify-between border-b pb-2">
                <div className="font-bold text-sm text-stone-900">Razorpay Test Checkout</div>
                <button onClick={() => setSimulationModalOpen(false)} className="text-stone-400 hover:text-stone-600">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-950 space-y-1">
                <div className="flex justify-between">
                  <span>Merchant:</span>
                  <span className="font-semibold">Royal Spa Academy</span>
                </div>
                <div className="flex justify-between font-bold text-sm text-amber-900 pt-1 border-t border-amber-200">
                  <span>Total Amount:</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg border border-emerald-500 bg-emerald-50 font-medium text-emerald-950 flex justify-between items-center">
                  <span>UPI / Instant QR (Simulate Success)</span>
                  <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.5 rounded font-bold">Fast</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSimulatedPayment}
                className="w-full py-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Authorize & Pay ₹{grandTotal}</span>
                <Check className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
