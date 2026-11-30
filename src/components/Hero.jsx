import React from 'react';
import { BookOpen, GraduationCap, ShieldCheck, CheckCircle2, ArrowRight, MessageCircle, Zap } from 'lucide-react';

export default function Hero({ onOpenBooking, onOpenUpi }) {
  return (
    <section className="bg-gradient-to-b from-stone-100 via-stone-50 to-white py-16 sm:py-20 border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse"></span>
              <span>Professional Massage Career Guide & Certified Training Academy</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-stone-900 font-bold leading-tight">
              Welcome to <br />
              <span className="text-amber-800">Royal Spa Academy</span>
            </h1>

            <div className="space-y-2 max-w-xl mx-auto lg:mx-0">
              <p className="text-stone-700 text-base sm:text-lg leading-relaxed">
                Launch your high-earning independent career with our step-by-step massage business E-Book, or enroll in government-certified professional spa therapist diploma programs.
              </p>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed border-t border-stone-200/80 pt-2 font-normal">
                हमारी स्टेप-बाय-स्टेप ई-बुक गाइड के साथ अपने हाई-इनकम करियर की शुरुआत करें, अथवा हमारे सरकार-मान्यता प्राप्त स्पा थेरेपिस्ट डिप्लोमा प्रोग्राम में एडमिशन लें।
              </p>
            </div>

            {/* Clear, simple CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={() => onOpenBooking('massage-ebook-guide')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Get Career E-Book (₹199)</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('courses');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-stone-100 text-stone-800 font-medium text-sm border border-stone-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-amber-700" />
                <span>Explore Academy Courses</span>
              </button>
            </div>

            {/* Simple Trust Bullets */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-stone-600 border-t border-stone-200">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-amber-700" /> Instant Digital Delivery (PDF + Link)
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-amber-700" /> 100% Practical Training
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Verified Secure Payment
              </span>
            </div>
          </div>

          {/* Right Visual Image */}
          <div className="lg:col-span-5">
            <div 
              onClick={() => onOpenUpi ? onOpenUpi() : onOpenBooking('massage-ebook-guide')}
              className="relative mx-auto max-w-md rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-[4/3] sm:aspect-[4/4] cursor-pointer group"
            >
              <img
                src="/images/hero-spa.jpg"
                alt="Royal Spa Academy E-Book & Courses"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5">
                <div className="text-white">
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-600 text-white text-[10px] font-bold uppercase tracking-wider mb-1">
                    <Zap className="w-3 h-3" />
                    Featured Digital Product
                  </div>
                  <h3 className="font-serif text-lg font-bold">Complete Massage Career E-Book</h3>
                  <p className="text-xs text-amber-200 font-medium">Instant Digital Access & Email Delivery • ₹199 (90% OFF)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
