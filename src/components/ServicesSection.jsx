import React from 'react';
import { SPA_SERVICES } from '../data/spaData';
import { Clock, CheckCircle2, ArrowRight, GraduationCap } from 'lucide-react';

export default function ServicesSection({ onOpenBooking }) {
  const courses = SPA_SERVICES.filter(s => s.type === 'course');

  return (
    <section id="courses" className="scroll-mt-24 py-16 sm:py-20 bg-stone-50 border-t border-stone-200">
      <div id="services" className="scroll-mt-24 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
            <GraduationCap className="w-3.5 h-3.5 text-amber-700" />
            <span>Government & ISO Recognized Programs</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mb-3">
            Professional Academy Courses
          </h2>
          <div className="space-y-1">
            <p className="text-stone-700 text-sm sm:text-base">
              Enroll in our certified training programs with hands-on practical skills and verified placement assistance.
            </p>
            <p className="text-stone-600 text-xs sm:text-sm pt-1">
              हमारे मान्यता प्राप्त ट्रेनिंग कोर्स में एडमिशन लें। रेज़रपे (Razorpay) से तुरंत सुरक्षित ऑनलाइन सीट बुकिंग।
            </p>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {courses.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs font-semibold text-stone-900 shadow-sm flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-700" />
                    <span>{item.duration}</span>
                  </div>

                  {item.popular && (
                    <div className="absolute top-3 left-3 bg-amber-700 text-white px-2.5 py-0.5 rounded-md text-[11px] font-bold shadow-sm">
                      Popular
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <h3 className="font-serif text-lg font-bold text-stone-900 leading-snug">
                      {item.name}
                    </h3>
                  </div>

                  <p className="text-xs text-stone-600 mb-4 leading-relaxed line-clamp-3 min-h-[3rem]">
                    {item.description}
                  </p>

                  {/* Bullet points */}
                  <div className="space-y-1.5 mb-4 border-t border-stone-200 pt-3">
                    {item.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-stone-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 flex-shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Price & Action - Fee Hidden */}
              <div className="p-5 pt-0 border-t border-stone-200/60 mt-auto">
                <div className="flex items-center justify-between mb-3 pt-3">
                  <div>
                    <span className="text-[10px] text-stone-500 uppercase tracking-wider block">Course Fee & Batches</span>
                    <span className="inline-block text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md">
                      Available on Request
                    </span>
                  </div>

                  <a
                    href="#contact"
                    className="px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Inquire Admission</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
