import React from 'react';
import { X, ShieldCheck, FileText, RefreshCw, Truck } from 'lucide-react';

export default function PolicyModal({ isOpen, onClose, policyType }) {
  if (!isOpen) return null;

  const policies = {
    terms: {
      title: 'Terms & Conditions (नियम व शर्तें)',
      icon: <FileText className="w-5 h-5 text-amber-500" />,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-stone-300 leading-relaxed">
          <p>
            Welcome to <b>Royal Spa Academy</b>. By accessing our website, purchasing our digital e-books, or booking our training courses, you agree to comply with and be bound by the following terms and conditions.
          </p>
          <h4 className="font-bold text-white text-sm pt-1">1. Educational & Training Purpose</h4>
          <p>
            All e-books, guide documents, and courses provided by Royal Spa Academy are strictly for educational and professional skill development purposes in spa and wellness therapy.
          </p>
          <h4 className="font-bold text-white text-sm pt-1">2. Digital Product Purchases</h4>
          <p>
            The Complete Massage Career E-Book Guide (priced at ₹199) is an electronic digital download package. Access links and download files are delivered electronically upon successful payment.
          </p>
          <h4 className="font-bold text-white text-sm pt-1">3. Intellectual Property</h4>
          <p>
            All course syllabus, e-book guide content, text, branding, and proprietary training materials are the sole intellectual property of Royal Spa Academy and may not be reproduced or resold without prior written consent.
          </p>
        </div>
      )
    },
    privacy: {
      title: 'Privacy Policy (गोपनीयता नीति)',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-stone-300 leading-relaxed">
          <p>
            At <b>Royal Spa Academy</b>, accessible from our official website, your privacy is our top priority. This document explains what information we collect and how we safeguard it.
          </p>
          <h4 className="font-bold text-white text-sm pt-1">1. Information We Collect</h4>
          <p>
            When you purchase our e-book or inquire about our academy courses, we may collect your name, email address, and phone number for delivery and verification purposes.
          </p>
          <h4 className="font-bold text-white text-sm pt-1">2. Payment Security</h4>
          <p>
            We do not store your debit/credit card numbers or UPI PIN on our servers. All transactions are securely processed through RBI-authorized payment gateways (such as Razorpay) with 256-bit SSL encryption.
          </p>
          <h4 className="font-bold text-white text-sm pt-1">3. Zero Spam Guarantee</h4>
          <p>
            Your personal details will never be sold, rented, or shared with third-party advertisers. All communications are strictly related to your purchased resource or inquiry.
          </p>
        </div>
      )
    },
    refund: {
      title: 'Refund & Cancellation Policy (रिफंड व रद्दीकरण नीति)',
      icon: <RefreshCw className="w-5 h-5 text-blue-500" />,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-stone-300 leading-relaxed">
          <h4 className="font-bold text-white text-sm">1. Digital E-Books Policy</h4>
          <p>
            Due to the immediate access nature of electronic digital products (Complete Massage Career E-Book Pack, ₹199), orders are generally non-refundable once the download link or document access has been granted.
          </p>
          <h4 className="font-bold text-white text-sm pt-1">2. Duplicate or Failed Transactions</h4>
          <p>
            If your account was charged twice for the same transaction due to a technical glitch, the duplicate payment will be automatically refunded back to your original payment method within 5–7 working days via our payment gateway.
          </p>
          <h4 className="font-bold text-white text-sm pt-1">3. Customer Support Assistance</h4>
          <p>
            If you experience any issues opening or accessing your e-book guide, please contact our support team at <b>royalspaacademy34@gmail.com</b> or call <b>+91 70730 64433</b> within 24 hours and we will re-send your verified access link promptly.
          </p>
        </div>
      )
    },
    shipping: {
      title: 'Shipping & Delivery Policy (डिलीवरी नीति)',
      icon: <Truck className="w-5 h-5 text-amber-400" />,
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-stone-300 leading-relaxed">
          <h4 className="font-bold text-white text-sm">1. Instant Electronic Delivery</h4>
          <p>
            Since the Massage Career E-Book is a 100% electronic digital download (PDF guide + WPS online link, 36.53 KB), no physical shipping is required.
          </p>
          <h4 className="font-bold text-white text-sm pt-1">2. Delivery Timeframe</h4>
          <p>
            Upon successful payment confirmation on our website, access is granted <b>instantly (within 0 to 5 minutes)</b> on your screen, and confirmation is sent to your registered email address.
          </p>
          <h4 className="font-bold text-white text-sm pt-1">3. Delivery Fees</h4>
          <p>
            All digital delivery is 100% free of charge. There are no shipping, handling, or hidden delivery costs.
          </p>
        </div>
      )
    }
  };

  const current = policies[policyType] || policies.terms;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-lg bg-stone-900 border border-stone-700 rounded-3xl shadow-2xl overflow-hidden my-8 text-white">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-stone-800 flex items-center justify-between bg-stone-950">
          <div className="flex items-center gap-2.5">
            {current.icon}
            <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
              {current.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 max-h-[60vh] overflow-y-auto space-y-4">
          {current.content}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-800 bg-stone-950/80 flex items-center justify-between text-xs text-stone-400">
          <span>Royal Spa Academy • Compliance Verified</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold transition-colors cursor-pointer"
          >
            Got It
          </button>
        </div>

      </div>
    </div>
  );
}
