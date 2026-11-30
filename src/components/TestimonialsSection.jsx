import React from 'react';
import { TESTIMONIALS } from '../data/spaData';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-100 text-gold-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" /> Guest Experiences
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-sage-900 font-light tracking-tight mb-4">
            Words from Our Cherished Guests
          </h2>
          <p className="text-sage-600 text-base sm:text-lg">
            Read real accounts of transformative rejuvenation from our sanctuary members and retreat guests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-spa-50/80 rounded-3xl p-8 border border-sage-100/90 shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between relative group hover:-translate-y-1"
            >
              <Quote className="w-10 h-10 text-sage-200 absolute top-6 right-6 pointer-events-none group-hover:text-gold-200 transition-colors" />

              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-sage-800 leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="border-t border-sage-200/60 pt-4">
                <div className="font-serif text-base font-bold text-sage-900">{t.name}</div>
                <div className="text-xs text-sage-600">{t.role}</div>
                <div className="mt-2 inline-flex items-center gap-1 text-[11px] text-sage-500 bg-white px-2.5 py-0.5 rounded-full border border-sage-200">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verified Guest • {t.service}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
