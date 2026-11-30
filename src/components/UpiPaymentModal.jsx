import React, { useState } from 'react';
import { 
  X, QrCode, Smartphone, ShieldCheck, 
  ExternalLink, Sparkles 
} from 'lucide-react';

export default function UpiPaymentModal({ 
  isOpen, 
  onClose, 
  amount = 199,
  productName = "Complete Massage Career E-Book Pack",
  customUpiId = "royalspaacademy@upi"
}) {
  const [activeTab, setActiveTab] = useState('qr'); // 'qr' or 'apps'

  if (!isOpen) return null;

  const payeeName = "Royal Spa Academy";
  const note = "Massage Career E-Book";

  // Standard generic UPI Link (opens app chooser on mobile)
  const genericUpiUrl = `upi://pay?pa=${encodeURIComponent(customUpiId)}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;
  
  // App-specific UPI deep links
  const gpayUrl = `gpay://upi/pay?pa=${encodeURIComponent(customUpiId)}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;
  const phonepeUrl = `phonepe://pay?pa=${encodeURIComponent(customUpiId)}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;
  const paytmUrl = `paytmmp://pay?pa=${encodeURIComponent(customUpiId)}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;

  // Dynamic QR Code generation via qrserver
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=10&data=${encodeURIComponent(genericUpiUrl)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-lg bg-stone-900 border border-stone-700/80 rounded-3xl shadow-2xl overflow-hidden my-6 text-white">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-stone-900 via-amber-950/60 to-stone-900 p-5 sm:p-6 border-b border-stone-800 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Direct UPI Instant Payment</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
            {productName}
          </h3>

          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-serif text-3xl font-extrabold text-amber-400">₹{amount}</span>
            <span className="text-xs text-stone-400 line-through">₹1,999</span>
            <span className="text-[11px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold ml-1">
              90% OFF
            </span>
          </div>
        </div>

        {/* Tab Selector: QR Code vs Direct UPI Apps */}
        <div className="flex border-b border-stone-800 bg-stone-950/50 p-1.5 gap-1.5">
          <button
            onClick={() => setActiveTab('qr')}
            className={`flex-1 py-2.5 px-3 rounded-xl font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'qr' 
                ? 'bg-amber-600/20 text-amber-300 border border-amber-500/40' 
                : 'text-stone-400 hover:text-white hover:bg-stone-800/50'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>Scan QR Code (Any App)</span>
          </button>

          <button
            onClick={() => setActiveTab('apps')}
            className={`flex-1 py-2.5 px-3 rounded-xl font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'apps' 
                ? 'bg-amber-600/20 text-amber-300 border border-amber-500/40' 
                : 'text-stone-400 hover:text-white hover:bg-stone-800/50'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Pay via UPI App (Mobile)</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-5 sm:p-6 space-y-5">
          
          {activeTab === 'qr' ? (
            /* QR Code Tab - Phone number is completely hidden */
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-white rounded-2xl shadow-lg border border-stone-200 mb-3">
                <img 
                  src={qrCodeUrl} 
                  alt="UPI Payment QR Code" 
                  className="w-48 h-48 sm:w-52 sm:h-52 object-contain"
                />
              </div>

              <p className="text-xs text-stone-300 font-medium max-w-xs">
                Google Pay, PhonePe, Paytm या किसी भी UPI स्कैनर से स्कैन करके <b>₹{amount}</b> का भुगतान करें
              </p>

              {/* Clean Brand Badge - NO phone number displayed */}
              <div className="w-full mt-3 py-2 px-3 bg-stone-950/80 rounded-xl border border-stone-800 flex items-center justify-center gap-2 text-stone-400 text-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-stone-300 font-medium">Official Academy QR Code • 100% Secure Transfer</span>
              </div>
            </div>
          ) : (
            /* Direct UPI Apps Tab (Works on Mobile) */
            <div className="space-y-3">
              <p className="text-xs text-stone-300 text-center mb-1">
                नीचे अपने पसंदीदा ऐप पर टैप करें (सीधे ऐप में ₹{amount} खुलेगा):
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* Google Pay */}
                <a
                  href={gpayUrl}
                  className="p-3.5 rounded-xl bg-stone-800/90 hover:bg-stone-700/90 border border-stone-700 flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 font-bold flex items-center justify-center text-sm">
                      G
                    </span>
                    <div className="text-left">
                      <div className="text-sm font-bold text-white group-hover:text-amber-300">Google Pay</div>
                      <div className="text-[10px] text-stone-400">Pay directly with GPay</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-amber-300" />
                </a>

                {/* PhonePe */}
                <a
                  href={phonepeUrl}
                  className="p-3.5 rounded-xl bg-stone-800/90 hover:bg-stone-700/90 border border-stone-700 flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 font-bold flex items-center justify-center text-sm">
                      Pe
                    </span>
                    <div className="text-left">
                      <div className="text-sm font-bold text-white group-hover:text-amber-300">PhonePe</div>
                      <div className="text-[10px] text-stone-400">Pay directly with PhonePe</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-amber-300" />
                </a>

                {/* Paytm */}
                <a
                  href={paytmUrl}
                  className="p-3.5 rounded-xl bg-stone-800/90 hover:bg-stone-700/90 border border-stone-700 flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 font-bold flex items-center justify-center text-sm">
                      ₹
                    </span>
                    <div className="text-left">
                      <div className="text-sm font-bold text-white group-hover:text-amber-300">Paytm</div>
                      <div className="text-[10px] text-stone-400">Pay directly with Paytm</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-amber-300" />
                </a>

                {/* Any UPI App */}
                <a
                  href={genericUpiUrl}
                  className="p-3.5 rounded-xl bg-stone-800/90 hover:bg-stone-700/90 border border-stone-700 flex items-center justify-between transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center text-sm">
                      UPI
                    </span>
                    <div className="text-left">
                      <div className="text-sm font-bold text-white group-hover:text-amber-300">Any UPI App</div>
                      <div className="text-[10px] text-stone-400">BHIM, CRED, Amazon Pay</div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-amber-300" />
                </a>
              </div>
            </div>
          )}

          {/* Clean Trust Assurance */}
          <div className="text-center text-[11px] text-stone-400 pt-1">
            <div className="flex items-center justify-center gap-1.5 text-stone-300 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Direct Bank Transfer • Instant Digital E-Book Delivery</span>
            </div>
            <p className="text-[10px] text-stone-500 mt-1">
              Google Pay, PhonePe, Paytm या किसी भी UPI ऐप से सीधे सुरक्षित भुगतान करें।
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
