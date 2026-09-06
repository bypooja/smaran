'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRightIcon } from '@/components/ui/Icons';

export function Navbar() {
  const currentPath = usePathname();
  const [pathname, setPathname] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (currentPath) setPathname(currentPath);
  }, [currentPath]);

  const navLinks = [
    { label: 'How It Works', href: '/how-it-works' },
    { label: 'Senior Sanctuary', href: '/senior-sanctuary' },
    { label: 'Caregiver Portal', href: '/caregiver-portal' },
    { label: 'Clinical Impact', href: '/clinical-impact' },
  ];

  return (
    <header className="sticky top-0 z-50 pt-3 pb-2 px-4 sm:px-6 w-full flex justify-center backdrop-blur-md bg-[#FAF9F7]/80">
      {/* Sleek, Compact Floating Pill Container */}
      <div className="w-full max-w-4xl">
        <div className="w-full bg-white/95 backdrop-blur-md rounded-full border border-[#E2ECE7] shadow-md shadow-[#2D7A62]/5 px-3 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between gap-2 sm:gap-3">
          
          {/* Brand / Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FAF9F7] p-1 border border-[#A8D7C4] flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="SMARAN Logo"
                width={32}
                height={32}
                className="object-contain"
                priority
              />
            </div>
            <span className="font-extrabold text-base sm:text-lg text-[#2D7A62] tracking-tight font-outfit">
              SMARAN
            </span>
          </Link>

          {/* Desktop Marketing Navigation Links with Active Highlighting */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-1.5 lg:gap-2">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-[13px] transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#EBF5F1] text-[#1E5A47] font-bold border border-[#A8D7C4] shadow-xs'
                      : 'font-semibold text-[#5A6B62] hover:text-[#2D7A62] hover:bg-[#FAF9F7]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls: Sign In & Get Started */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Sign In Link */}
            <Link
              href="/login"
              className={`text-xs sm:text-sm font-bold px-2.5 py-1.5 rounded-full transition-colors whitespace-nowrap ${
                pathname === '/login'
                  ? 'bg-[#EBF5F1] text-[#2D7A62]'
                  : 'text-[#1E2A24] hover:text-[#2D7A62]'
              }`}
            >
              Sign In
            </Link>

            {/* Primary CTA Button */}
            <Link href="/register">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#2D7A62] text-white text-xs sm:text-[13px] font-bold hover:bg-[#23634F] active:scale-95 transition-all shadow-sm shadow-[#2D7A62]/20 cursor-pointer whitespace-nowrap"
              >
                <span>Get Started</span>
                <ArrowRightIcon className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
              </button>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-full text-[#1E2A24] hover:bg-[#FAF9F7] focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 bg-white border border-[#E2ECE7] rounded-3xl shadow-xl p-4 animate-fade-in space-y-3">
            <div className="grid grid-cols-1 gap-1.5 text-sm">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`p-3 rounded-2xl transition-colors ${
                      isActive
                        ? 'bg-[#EBF5F1] text-[#1E5A47] font-bold border border-[#A8D7C4]'
                        : 'bg-[#FAF9F7] text-[#1E2A24] font-semibold hover:bg-[#EBF5F1] hover:text-[#2D7A62]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#E2ECE7] flex items-center justify-between gap-3">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-1/2 py-2.5 text-center text-xs font-bold text-[#2D7A62] bg-[#EBF5F1] rounded-xl"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-1/2 py-2.5 text-center text-xs font-bold text-white bg-[#2D7A62] rounded-xl"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#1E5A47] text-white border-t border-[#2D7A62] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white p-1">
                <Image src="/logo.png" alt="SMARAN" width={40} height={40} className="object-contain" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight font-outfit">SMARAN</span>
            </div>
            <p className="text-sm text-[#B5DEC6] leading-relaxed">
              AI-driven cognitive care, adaptive memory games, and compassionate daily assistance designed with love for dementia patients and caregivers.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4 text-[#F9C5A0] tracking-wide font-outfit">Explore Platform</h4>
            <ul className="space-y-2.5 text-sm text-[#E0F2E8]">
              <li><Link href="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="/senior-sanctuary" className="hover:text-white transition-colors">Senior Sanctuary</Link></li>
              <li><Link href="/caregiver-portal" className="hover:text-white transition-colors">Caregiver Command</Link></li>
              <li><Link href="/clinical-impact" className="hover:text-white transition-colors">Clinical Impact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4 text-[#F9C5A0] tracking-wide font-outfit">Portals & Access</h4>
            <ul className="space-y-2.5 text-sm text-[#E0F2E8]">
              <li><Link href="/register" className="hover:text-white transition-colors">Create Caregiver Account</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Senior Sign In (PIN)</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Caregiver Sign In</Link></li>
              <li><Link href="/onboarding" className="hover:text-white transition-colors">Vision Calibration</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4 text-[#F9C5A0] tracking-wide font-outfit">Elderly Accessibility</h4>
            <p className="text-sm text-[#B5DEC6] mb-4">
              Calibrated for diopter vision correction, low cognitive fatigue, voice prompts, and zero sensory overload.
            </p>
            <div className="inline-block p-3 rounded-2xl bg-[#164738] border border-[#2D7A62] text-xs text-[#E0F2E8]">
              <span className="font-bold text-white block mb-0.5">Emergency Helpline:</span>
              1800-SMARAN-CARE (24x7)
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#2D7A62]/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8FC4A5]">
          <div>© 2026 SMARAN Cognitive Platform. Built for Indian Families & Clinicians.</div>
          <div className="flex gap-6">
            <Link href="/" className="hover:underline">Privacy Policy</Link>
            <Link href="/" className="hover:underline">Clinical Disclaimer</Link>
            <Link href="/" className="hover:underline">Accessibility Standards</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}