import React, { useState } from 'react';
import { Phone, Calendar, Menu, X, Settings, ListOrdered, GraduationCap, Smartphone, CreditCard } from 'lucide-react';

export default function Navbar({ onOpenBooking, onOpenUpi, onOpenAdmin, onOpenSettings, razorpayStatus, onSelectTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e, targetId, tabName = null) => {
    e.preventDefault();
    if (tabName && onSelectTab) {
      onSelectTab(tabName);
    }
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Main Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-3">
            <img
              src="/images/royal-spa-logo.png"
              alt="Royal Spa Academy Logo"
              className="w-11 h-11 rounded-xl object-cover shadow-sm border border-amber-700/30"
            />
            <div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-900 block leading-tight">
                ROYAL SPA ACADEMY
              </span>
              <span className="text-[11px] tracking-wider text-amber-800 uppercase font-semibold block">
                Spa Sanctuary & Professional Training
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-7 text-sm font-medium text-stone-700">
            <a
              href="#ebook"
              onClick={(e) => handleNavClick(e, 'ebook')}
              className="text-amber-900 font-bold hover:text-amber-700 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Career E-Book (₹199)</span>
            </a>
            <a
              href="#courses"
              onClick={(e) => handleNavClick(e, 'courses')}
              className="hover:text-amber-800 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-amber-700" />
              <span>Academy Courses</span>
            </a>
            <a
              href="#why-us"
              onClick={(e) => handleNavClick(e, 'why-us')}
              className="hover:text-amber-800 transition-colors cursor-pointer"
            >
              Why Us
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="hover:text-amber-800 transition-colors cursor-pointer"
            >
              Contact & Location
            </a>
          </nav>

          {/* Right Action */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onOpenBooking('massage-ebook-guide')}
              className="px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-sm font-medium transition-all shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <CreditCard className="w-4 h-4 text-amber-300" />
              <span>Buy E-Book (₹199)</span>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-stone-700 hover:text-stone-900"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-stone-200 px-6 py-4 space-y-3">
            <a
              href="#ebook"
              onClick={(e) => handleNavClick(e, 'ebook')}
              className="block text-sm font-bold text-amber-900 py-1"
            >
              💰 Career E-Book Guide (₹199)
            </a>
            <a
              href="#courses"
              onClick={(e) => handleNavClick(e, 'courses')}
              className="block text-sm font-medium text-stone-800 py-1"
            >
              🎓 Academy Courses & Training
            </a>
            <a
              href="#why-us"
              onClick={(e) => handleNavClick(e, 'why-us')}
              className="block text-sm font-medium text-stone-800 py-1"
            >
              Why Choose Royal Spa
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="block text-sm font-medium text-stone-800 py-1"
            >
              Contact & Hours
            </a>
            <div className="pt-2 border-t border-stone-100 flex flex-col gap-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenBooking('massage-ebook-guide'); }}
                className="w-full bg-amber-700 text-white py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Buy E-Book with Razorpay</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
