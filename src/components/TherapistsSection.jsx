import React from 'react';
import { THERAPISTS } from '../data/spaData';
import { Sparkles, Star } from 'lucide-react';

export default function TherapistsSection({ onOpenBooking }) {
  return (
    <section id="therapists" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-100 text-sage-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" /> Master Healers
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-sage-900 font-light tracking-tight mb-4">
            Guided by Certified Practitioners
          </h2>
          <p className="text-sage-600 text-base sm:text-lg">
            Our certified therapists bring decades of international expertise in Ayurvedic medicine, Balinese bodywork, and clinical aesthetic rejuvenation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {THERAPISTS.map((therapist) => (
            <div
              key={therapist.id}
              className="bg-spa-50/70 rounded-3xl overflow-hidden border border-sage-100 shadow-sm hover:shadow-luxury transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={therapist.image}
                    alt={therapist.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <span className="bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full font-medium">
                      {therapist.experience}
                    </span>
                    <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full">
                      <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                      <span className="font-semibold">{therapist.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-sage-900 mb-0.5">
                    {therapist.name}
                  </h3>
                  <p className="text-xs text-sage-600 mb-3">{therapist.title}</p>

                  <div className="space-y-1.5 border-t border-sage-200/60 pt-3">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-sage-500 block">
                      Specializations:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {therapist.specialties.map((s, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-white border border-sage-200 text-[11px] text-sage-700"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => onOpenBooking(null)}
                  className="w-full py-2.5 rounded-xl border border-sage-300 hover:border-sage-800 text-sage-800 hover:text-white hover:bg-sage-800 text-xs font-semibold transition-all"
                >
                  Request {therapist.name.split(' ')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
