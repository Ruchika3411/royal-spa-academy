import React from 'react';
import { WHY_CHOOSE_US } from '../data/spaData';
import { Award, Leaf, GraduationCap, Sparkles } from 'lucide-react';

export default function WhyChooseUs() {
  const icons = [
    <Award className="w-6 h-6 text-amber-700" />,
    <Leaf className="w-6 h-6 text-emerald-700" />,
    <GraduationCap className="w-6 h-6 text-amber-700" />,
    <Sparkles className="w-6 h-6 text-amber-700" />,
  ];

  return (
    <section id="why-us" className="scroll-mt-24 py-16 bg-stone-100 border-y border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest font-bold text-amber-800 block mb-1">
            Our Standards
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
            Why Choose Royal Spa Academy
          </h2>
          <p className="text-stone-600 text-sm mt-2">
            Combining traditional therapeutic healing with certified professional academy standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center mb-4">
                {icons[idx]}
              </div>
              <h3 className="font-serif text-base font-bold text-stone-900 mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
