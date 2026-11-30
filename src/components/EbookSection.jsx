import React from 'react';
import { 
  BookOpen, Sparkles, Download, CheckCircle2, ShieldCheck, 
  ArrowRight, FileText, Link as LinkIcon, Zap, MapPin, IndianRupee, MessageCircle
} from 'lucide-react';

export default function EbookSection({ onOpenBooking, onOpenUpi }) {
  return (
    <section id="ebook" className="scroll-mt-24 py-16 sm:py-20 bg-gradient-to-b from-stone-900 to-stone-950 text-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>डिजिटल ई-बुक & स्टेप-बाय-स्टेप ट्रेनिंग गाइड</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
            💰 कम लागत में हाई इनकम!
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            यह गाइड आपको सिखाएगी कि आप अपने एरिया में प्रोफेशनल मसाज सर्विस देकर प्रति घंटा ₹1500 से ₹4000 तक की अच्छी इनकम कैसे कमा सकते हैं।
          </p>
        </div>

        {/* Main Grid: Details + Purchase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Feature Highlights */}
          <div className="lg:col-span-7 space-y-6">
            {/* Box 1: Earning Potential */}
            <div className="bg-stone-800/80 border border-stone-700/80 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">
                  ₹
                </span>
                <h3 className="font-serif text-lg font-bold text-white">
                  शानदार कमाई का अवसर (High Income Potential)
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                ✅ <b>1 घंटे की मसाज सर्विस के लिए ग्राहक ₹1500 से ₹4000 तक भुगतान कर सकते हैं।</b>
              </p>
              <p className="text-xs text-stone-400 mt-1">
                फुल कंट्रोल – अपनी सुविधानुसार पार्ट-टाइम या फुल-टाइम काम करें। कॉलेज स्टूडेंट्स, नौकरीपेशा और बिज़नेस करने वालों के लिए बेहतरीन साइड इनकम।
              </p>
            </div>

            {/* Box 2: How to reach clients */}
            <div className="bg-stone-800/80 border border-stone-700/80 rounded-2xl p-5 shadow-sm space-y-2">
              <div className="flex items-center gap-2.5 mb-1">
                <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm">
                  🔍
                </span>
                <h3 className="font-serif text-lg font-bold text-white">
                  ग्राहकों तक कैसे पहुंचें? (How to Reach Customers)
                </h3>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-stone-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>यह ईबुक आपको विस्तार से सिखाएगी कि ग्राहक आपसे सीधे कैसे संपर्क करेंगे।</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>ग्राहक आपको घर पर या होटल में पर्सनल सेशन के लिए बुला सकते हैं।</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>पूरी प्रक्रिया <b>100% आसान, सुरक्षित और गोपनीय</b> है।</span>
                </li>
              </ul>
            </div>

            {/* Box 3: Location Freedom */}
            <div className="bg-stone-800/80 border border-stone-700/80 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm">
                  📍
                </span>
                <h3 className="font-serif text-lg font-bold text-white">
                  लोकेशन की कोई चिंता नहीं!
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                ग्राहक आपके आसपास ही उपलब्ध होंगे। इस गाइड में पूरी सर्विस प्रोसेस का <b>स्टेप-बाय-स्टेप तरीका और सुरक्षित व प्रभावी तरीके से काम करने के सीक्रेट टिप्स</b> दिए गए हैं।
              </p>
            </div>
          </div>

          {/* Right Column: Checkout Package Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-b from-stone-800 to-stone-900 border-2 border-amber-600/50 rounded-3xl p-6 sm:p-7 shadow-2xl relative">
              {/* Top Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-700">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 block">
                    Instant Digital Delivery
                  </span>
                  <h4 className="font-serif text-lg font-bold text-white">
                    Complete Massage Business E-Book Pack
                  </h4>
                </div>
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
                  <Zap className="w-4 h-4" />
                </div>
              </div>

              {/* What You'll Get Box */}
              <div className="my-5 p-4 rounded-xl bg-stone-900/90 border border-stone-700/60 text-xs space-y-2.5">
                <div className="font-semibold text-amber-300 text-[11px] uppercase tracking-wider">
                  What You'll Get (पैकेज विवरण)
                </div>

                <div className="flex items-center justify-between py-1 border-b border-stone-800">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-stone-300" /> Number of resources:
                  </span>
                  <span className="font-bold text-white">2 Resources</span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-stone-800">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <LinkIcon className="w-3.5 h-3.5 text-stone-300" /> Resource content:
                  </span>
                  <span className="font-bold text-white">PDF File + Guide Link</span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-stone-800">
                  <span className="text-stone-400">Total file size:</span>
                  <span className="font-mono font-bold text-stone-200">36.53 KB</span>
                </div>

                <div className="flex items-center justify-between py-1 text-emerald-400">
                  <span>📩 डिलीवरी माध्यम:</span>
                  <span className="font-medium">तुरंत डिजिटल एक्सेस व ईमेल पर</span>
                </div>
              </div>

              {/* Price & Purchase CTA */}
              <div className="space-y-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-stone-400 line-through block">M.R.P: ₹1,999</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-serif text-3xl font-bold text-white">₹199</span>
                      <span className="text-xs text-emerald-400 font-semibold">(90% OFF आज के लिए)</span>
                    </div>
                  </div>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2.5 py-1 rounded-full font-bold">
                    One-time Fee
                  </span>
                </div>

                <button
                  onClick={() => onOpenBooking('massage-ebook-guide')}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 hover:from-amber-700 hover:to-amber-900 text-white font-bold text-sm sm:text-base shadow-lg transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Buy E-Book Now (₹199 via Razorpay / UPI)</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Digital Delivery Policy Note */}
                <div className="text-[11px] text-stone-400 text-center leading-snug pt-1">
                  🔒 सुरक्षित ऑनलाइन भुगतान (Google Pay / PhonePe / कार्ड / नेटबैंकिंग)
                  <p className="text-[10px] text-stone-500 mt-1">
                    *भुगतान सफल होते ही तुरंत स्क्रीन पर ई-बुक गाइड लिंक और अकादमी संपर्क विवरण प्राप्त होगा।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
