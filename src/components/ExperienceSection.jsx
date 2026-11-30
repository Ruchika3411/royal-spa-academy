import React from 'react';
import { FACILITIES } from '../data/spaData';
import { Sparkles, Droplets, Flame, Wind, Coffee } from 'lucide-react';

export default function ExperienceSection() {
  const pillars = [
    {
      icon: <Droplets className="w-6 h-6 text-sage-600" />,
      title: 'Hydrothermal Circuit',
      desc: 'Mineral vitality pool, cold plunge immersion, and cascading shoulder jets to activate blood microcirculation.',
    },
    {
      icon: <Flame className="w-6 h-6 text-gold-500" />,
      title: 'Nordic Cedar Saunas',
      desc: 'Natural Scandinavian red cedar infused with crushed eucalyptus leaves to detoxify pores and induce cellular recovery.',
    },
    {
      icon: <Wind className="w-6 h-6 text-sage-500" />,
      title: 'Aromatherapeutic Steam',
      desc: 'Infused steam chambers vaporizing lavender, myrrh and lemongrass essential oils to clear respiratory airways.',
    },
    {
      icon: <Coffee className="w-6 h-6 text-spa-600" />,
      title: 'Artisanal Herbal Apothecary',
      desc: 'Customized adaptogenic herbal teas and cold-pressed botanical infusions to restore internal metabolic balance.',
    },
  ];

  return (
    <section id="experience" className="py-24 bg-spa-100/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-200/80 text-sage-900 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" /> The Sanctuary Environment
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-sage-900 font-light tracking-tight mb-4">
            A Multi-Sensory Journey to Wholeness
          </h2>
          <p className="text-sage-700 text-base sm:text-lg">
            Beyond standard treatments, Aura Sanctuary offers a peaceful retreat for body and soul. Every guest receives complimentary access to our hydrothermal sanctuary prior to their service.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl border border-sage-200/70 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-spa-50 flex items-center justify-center mb-4 border border-sage-200/60">
                {pillar.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-sage-900 mb-2">{pillar.title}</h3>
              <p className="text-xs sm:text-sm text-sage-600 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FACILITIES.map((facility, idx) => (
            <div
              key={idx}
              className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 h-96 flex flex-col justify-end p-6 border border-white/60"
            >
              <img
                src={facility.image}
                alt={facility.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-950/90 via-sage-950/40 to-transparent"></div>

              <div className="relative z-10 text-white">
                <span className="text-[10px] tracking-widest uppercase font-semibold text-gold-300 block mb-1">
                  Sanctuary Facility 0{idx + 1}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold mb-2 leading-tight">
                  {facility.title}
                </h3>
                <p className="text-xs text-white/80 line-clamp-3 leading-relaxed">
                  {facility.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
