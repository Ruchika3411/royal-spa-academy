import React, { useState } from 'react';
import { FAQS } from '../data/spaData';
import { MapPin, Phone, Mail, Clock, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import PolicyModal from './PolicyModal';

export default function Footer({ onOpenBooking, onOpenUpi }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [activePolicy, setActivePolicy] = useState(null);

  return (
    <footer id="contact" className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Simple FAQs */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="text-center mb-8">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block mb-1">
              Help & Information
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-stone-800/80 rounded-xl border border-stone-700/60 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 text-sm font-medium text-white hover:text-amber-300"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-stone-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-4 text-xs text-stone-300 leading-relaxed border-t border-stone-700/50 pt-2.5">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Location Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-stone-800 text-xs sm:text-sm">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-700 text-white flex items-center justify-center font-serif text-lg font-bold">
                R
              </div>
              <span className="font-serif text-xl font-bold text-white tracking-tight">
                ROYAL SPA ACADEMY
              </span>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed">
              Your sanctuary for authentic therapeutic relaxation and accredited spa career training programs.
            </p>
          </div>

          {/* Location & Contact */}
          <div className="space-y-2.5">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-2">
              Sanctuary Location
            </h4>
            <div className="flex items-start gap-2 text-stone-300">
              <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>Royal Spa Academy, 2nd Floor, City Center Plaza, Main High Street, India</span>
            </div>
            <div className="flex items-center gap-2 text-stone-300">
              <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <a href="tel:+917073064433" className="hover:text-white font-medium">+91 70730 64433</a>
            </div>
            <div className="flex items-center gap-2 text-stone-300">
              <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <a href="mailto:royalspaacademy34@gmail.com" className="hover:text-white">royalspaacademy34@gmail.com</a>
            </div>
          </div>

          {/* Opening Timings & CTA */}
          <div className="space-y-2.5">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-2">
              Working Hours
            </h4>
            <div className="flex items-center gap-2 text-stone-300">
              <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>Monday – Sunday: 9:00 AM – 9:00 PM</span>
            </div>
            <div className="pt-2">
              <button
                onClick={() => onOpenUpi ? onOpenUpi() : onOpenBooking('massage-ebook-guide')}
                className="w-full py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-xs shadow-sm cursor-pointer"
              >
                Buy Career E-Book (₹199 via UPI)
              </button>
            </div>
          </div>
        </div>

        {/* Legal Policies Required for Razorpay Approval */}
        <div className="py-4 my-2 border-t border-b border-stone-800 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-stone-400">
          <button onClick={() => setActivePolicy('terms')} className="hover:text-amber-300 transition-colors cursor-pointer">
            Terms & Conditions
          </button>
          <span>•</span>
          <button onClick={() => setActivePolicy('privacy')} className="hover:text-amber-300 transition-colors cursor-pointer">
            Privacy Policy
          </button>
          <span>•</span>
          <button onClick={() => setActivePolicy('refund')} className="hover:text-amber-300 transition-colors cursor-pointer">
            Refund & Cancellation Policy
          </button>
          <span>•</span>
          <button onClick={() => setActivePolicy('shipping')} className="hover:text-amber-300 transition-colors cursor-pointer">
            Shipping & Delivery Policy
          </button>
        </div>

        {/* Bottom copyright */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} Royal Spa Academy. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>Direct Instant UPI Payment & Verified Digital Delivery</span>
          </div>
        </div>

        {/* Policy Modal Popup */}
        <PolicyModal
          isOpen={Boolean(activePolicy)}
          onClose={() => setActivePolicy(null)}
          policyType={activePolicy}
        />
      </div>
    </footer>
  );
}
