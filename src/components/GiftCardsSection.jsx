import React, { useState } from 'react';
import { Gift, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

export default function GiftCardsSection({ onOpenBooking }) {
  const [selectedVoucher, setSelectedVoucher] = useState(5000);

  const voucherTiers = [
    { value: 3000, label: 'Serenity Awakening', perks: 'Valid for any 60-min Ritual + Herbal Tea Tasting' },
    { value: 5000, label: 'Imperial Indulgence', perks: 'Valid for 90-min Therapy + Hydrothermal Access + Aromatherapy Blend' },
    { value: 10000, label: 'Royal Couple / VIP Sanctuary Pass', perks: 'All-inclusive VIP Suite, 120-min Dual Rituals & Champagne Service' },
  ];

  return (
    <section id="giftcards" className="py-24 bg-gradient-to-b from-white to-spa-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-sage-900 via-sage-800 to-sage-950 rounded-3xl p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl border border-sage-700/60">
          <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-gold-500/10 filter blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-400/20 border border-gold-400/40 text-gold-300 text-xs font-semibold uppercase tracking-wider">
                <Gift className="w-3.5 h-3.5" /> Gift of Serenity
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light leading-tight">
                Give Someone Special an{' '}
                <span className="italic text-gold-300">Unforgettable Sanctuary</span> Experience
              </h2>

              <p className="text-sage-200 text-sm sm:text-base leading-relaxed">
                Whether for birthdays, anniversaries, bridal showers, or corporate rewards, an Aura Sanctuary Gift Voucher delivers blissful peace. Instantly delivered with custom personalized messaging via email or SMS.
              </p>

              <div className="space-y-3 pt-2">
                <label className="text-xs uppercase tracking-wider font-semibold text-gold-300 block">
                  Select Voucher Value (INR):
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {voucherTiers.map((tier) => (
                    <div
                      key={tier.value}
                      onClick={() => setSelectedVoucher(tier.value)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        selectedVoucher === tier.value
                          ? 'border-gold-400 bg-gold-500/20 shadow-md ring-1 ring-gold-400'
                          : 'border-sage-700/70 bg-sage-800/50 hover:bg-sage-800'
                      }`}
                    >
                      <div className="text-xl font-bold font-serif text-white">₹{tier.value.toLocaleString()}</div>
                      <div className="text-xs font-semibold text-gold-300 mt-1">{tier.label}</div>
                      <div className="text-[11px] text-sage-300 mt-1 leading-snug">{tier.perks}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={() => onOpenBooking('couples-royal-retreat')}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-sage-950 font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-sage-950" />
                  <span>Purchase Voucher (₹{selectedVoucher.toLocaleString()}) via Razorpay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs text-sage-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Valid for 12 months from purchase
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm aspect-[1.58/1] rounded-3xl bg-gradient-to-br from-spa-100 via-white to-spa-200 text-sage-950 p-6 shadow-2xl border-2 border-gold-300/40 relative flex flex-col justify-between overflow-hidden transform hover:rotate-1 transition-transform">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-300/20 rounded-full filter blur-xl"></div>
                
                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <span className="font-serif text-2xl font-bold tracking-wider text-sage-900">AURA</span>
                    <span className="text-[9px] uppercase tracking-widest text-spa-600 block">Sanctuary Gift Pass</span>
                  </div>
                  <Gift className="w-6 h-6 text-gold-500" />
                </div>

                <div className="relative z-10 py-3">
                  <div className="text-xs text-sage-600 uppercase tracking-widest">Card Value</div>
                  <div className="font-serif text-3xl font-extrabold text-sage-900">₹{selectedVoucher.toLocaleString()}</div>
                  <div className="text-[11px] text-sage-700 italic mt-0.5">Complimentary Hydro-Pool & Herbal Tea included</div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-sage-600 border-t border-sage-300/60 pt-3 relative z-10">
                  <span>TRANSFERABLE & SECURED</span>
                  <span className="font-mono">NO: AURA-VOUCH-{selectedVoucher}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
