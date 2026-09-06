'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Navbar, Footer } from '@/components/layout/Navbar';
import { Button, Card, Badge } from '@/components/ui/Button';
import {
  PageTransition,
  AnimatedHero,
  HeroItem,
  ScrollSection,
  ScrollStaggerGrid,
  ScrollStaggerCard,
} from '@/components/ui/MotionWrapper';
import {
  SparklesIcon,
  ShieldCheckIcon,
  HeartIcon,
  ArrowRightIcon,
  UserIcon,
  CheckIcon,
  EyeIcon,
  BellIcon,
} from '@/components/ui/Icons';

export default function HowItWorksPage() {
  const steps = [
    {
      num: '01',
      title: 'Caregiver Registration & Loved One Setup',
      desc: 'The family caregiver signs up and chooses either to create a brand new profile for their senior loved one (generating a simple 4-digit PIN) or link an existing patient ID.',
      badge: 'Account Setup',
      points: [
        'Secure password & JWT authorization for the caregiver',
        'Automatic generation of easy Senior Patient ID & PIN',
        'Zero complex forms for the senior to fill',
      ],
    },
    {
      num: '02',
      title: 'Vision Calibration & Cultural Customization',
      desc: 'Calibrate font sizes and contrast to match your loved one’s vision (+0.0D to +3.0D diopter correction), select their native tongue (Hindi, English, Kannada, Tamil), and upload cherished family photographs.',
      badge: 'Personalization',
      points: [
        'Anti-glare high-contrast visual themes',
        'Upload anniversary, childhood, and temple photos',
        'Gentle Indian voice assistant synthesized prompts',
      ],
    },
    {
      num: '03',
      title: 'Daily Soothing Gameplay for the Senior',
      desc: 'The senior signs in seamlessly using their Patient ID and PIN to access their stress-free sanctuary: Memory Match, Pattern Tap, Daily Routines, and Object Recognition.',
      badge: 'Daily Engagement',
      points: [
        'Large 48px+ touch targets for arthritic fingers',
        'Zero failure screens, penalty timers, or buzzer sounds',
        'Nostalgic storytelling and episodic recall triggers',
      ],
    },
    {
      num: '04',
      title: 'Real-Time Caregiver Reassurance & Clinical Reports',
      desc: 'While the senior plays, SMARAN quietly analyzes cognitive response times, focus velocity, and memory stability, giving the caregiver actionable charts and printable doctor summaries.',
      badge: 'Clinical Tracking',
      points: [
        'Multi-patient switcher to monitor both parents or loved ones',
        'Missed reminder and wander risk alerts',
        'Exportable MMSE cognitive health PDF reports',
      ],
    },
  ];

  return (
    <PageTransition className="min-h-screen bg-[#FAF9F7] text-[#1E2A24] font-sans selection:bg-[#F9C5A0] selection:text-[#1E2A24]">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-24 overflow-hidden">
        {/* Animated Hero Header */}
        <AnimatedHero className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <HeroItem>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF5F1] border border-[#A8D7C4] text-[#1E5A47] text-xs sm:text-sm font-bold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#2D7A62] animate-pulse" />
              <span>Step-by-Step Overview</span>
            </div>
          </HeroItem>

          <HeroItem>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-outfit text-[#1E2A24] tracking-tight">
              How SMARAN Works
            </h1>
          </HeroItem>

          <HeroItem>
            <p className="text-base sm:text-lg text-[#5A6B62] leading-relaxed">
              Bridging compassionate daily senior engagement with clinical clarity for family caregivers. Here is how easy it is to start.
            </p>
          </HeroItem>
        </AnimatedHero>

        {/* Steps List with Scroll Reveal */}
        <ScrollStaggerGrid className="space-y-8" staggerDelay={0.15}>
          {steps.map((step, idx) => (
            <ScrollStaggerCard key={step.num}>
              <Card className="p-8 sm:p-10 border-2 border-[#E2ECE7] bg-white shadow-sm flex flex-col md:flex-row gap-8 items-start hover:border-[#8FC4A5] transition-all">
                <div className="w-16 h-16 rounded-3xl bg-[#EBF5F1] text-[#2D7A62] font-black text-2xl font-outfit flex items-center justify-center border-2 border-[#A8D7C4] shrink-0 shadow-xs">
                  {step.num}
                </div>

                <div className="space-y-4 flex-1">
                  <div className="flex items-center gap-3">
                    <Badge variant={idx % 2 === 0 ? 'green' : 'peach'}>{step.badge}</Badge>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-outfit text-[#1E2A24]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5A6B62] leading-relaxed">
                    {step.desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {step.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1E2A24]">
                        <div className="w-4 h-4 rounded-full bg-[#2D7A62] text-white flex items-center justify-center text-[10px] shrink-0">✓</div>
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </ScrollStaggerCard>
          ))}
        </ScrollStaggerGrid>

        {/* CTA Banner (Scroll Reveal) */}
        <ScrollSection className="mt-16 p-8 sm:p-12 rounded-3xl bg-[#2D7A62] text-white text-center space-y-6 shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold font-outfit">
            Ready to Setup Care for Your Loved One?
          </h2>
          <p className="text-sm sm:text-base text-[#E0F2E8] max-w-xl mx-auto">
            Create your caregiver sanctuary in less than 2 minutes. Free and designed with love for Indian families.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" variant="peach">
                Create Free Caregiver Account
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                Sign In to Portal
              </Button>
            </Link>
          </div>
        </ScrollSection>
      </main>

      <Footer />
    </PageTransition>
  );
}