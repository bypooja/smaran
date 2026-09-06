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
  ChartBarIcon,
  ShieldCheckIcon,
  BellIcon,
  FileTextIcon,
  UserIcon,
  ArrowRightIcon,
  CheckIcon,
  HeartIcon,
} from '@/components/ui/Icons';

export default function CaregiverPortalInfoPage() {
  const tools = [
    {
      title: 'Multi-Patient Switcher',
      desc: 'Care for both parents or multiple loved ones from a single caregiver account. Seamlessly switch between patients to view customized routines and trends.',
      badge: 'Account Management',
    },
    {
      title: 'Cognitive Velocity Trends',
      desc: 'Track longitudinal Mini-Mental State (MMSE) estimates, reaction speed stability, and visual recognition accuracy plotted over days, weeks, and months.',
      badge: 'Clinical Analytics',
    },
    {
      title: 'Audio Reminders & Medication Bot',
      desc: 'Schedule spoken cues for morning medications, daily hydration, and evening walks in your loved oneâ€™s preferred Indian dialect.',
      badge: 'Daily Assistance',
    },
    {
      title: 'Doctor PDF Report Generation',
      desc: 'Generate printable, objective clinical cognitive health summaries for neurologist appointments and family discussions with a single click.',
      badge: 'Medical Sharing',
    },
  ];

  return (
    <PageTransition className="min-h-screen bg-[#FAF9F7] text-[#1E2A24] font-sans selection:bg-[#F9C5A0] selection:text-[#1E2A24]">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-24 overflow-hidden">
        {/* Animated Hero Header */}
        <AnimatedHero className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <HeroItem>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF6EF] border border-[#F9C5A0] text-[#A75A24] text-xs sm:text-sm font-bold shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#A75A24] animate-pulse" />
              <span>Caregiver Command Center</span>
            </div>
          </HeroItem>

          <HeroItem>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-outfit text-[#1E2A24] tracking-tight">
              Reassurance & Clarity for Caregivers
            </h1>
          </HeroItem>

          <HeroItem>
            <p className="text-base sm:text-lg text-[#5A6B62] leading-relaxed">
              Dementia care is emotionally demanding. SMARAN equips caregivers with real-time insight, automated spoken reminders, and clinical tracking.
            </p>
          </HeroItem>
        </AnimatedHero>

        {/* Features Grid (Scroll Reveal) */}
        <ScrollStaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" staggerDelay={0.12}>
          {tools.map((tool) => (
            <ScrollStaggerCard key={tool.title}>
              <Card className="h-full p-8 border-2 border-[#E2ECE7] bg-white shadow-sm space-y-4 hover:border-[#F9C5A0] transition-all">
                <Badge variant="peach">{tool.badge}</Badge>
                <h3 className="text-xl font-bold font-outfit text-[#1E2A24]">
                  {tool.title}
                </h3>
                <p className="text-sm text-[#5A6B62] leading-relaxed">
                  {tool.desc}
                </p>
              </Card>
            </ScrollStaggerCard>
          ))}
        </ScrollStaggerGrid>

        {/* Security & Access Protection Card (Scroll Reveal) */}
        <ScrollSection className="p-8 sm:p-12 rounded-3xl bg-white border-2 border-[#2D7A62] shadow-xl space-y-6">
          <div className="flex items-center gap-3 text-[#2D7A62]">
            <ShieldCheckIcon className="w-7 h-7 text-[#2D7A62]" />
            <h2 className="text-2xl font-extrabold font-outfit text-[#1E2A24]">
              Strict Role Separation & Security
            </h2>
          </div>
          <p className="text-sm text-[#5A6B62] leading-relaxed">
            Patient accounts are strictly locked out of clinical configurations, medication management, and analytics. Only authenticated caregivers with cryptographic JWT tokens can modify game difficulties, upload photos, or view clinical logs.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7]">
              <div className="text-xs font-bold text-[#2D7A62] uppercase">Senior Access Level</div>
              <div className="text-sm font-bold text-[#1E2A24] mt-1">Play Games & Complete Routines Only</div>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7]">
              <div className="text-xs font-bold text-[#2D7A62] uppercase">Caregiver Access Level</div>
              <div className="text-sm font-bold text-[#1E2A24] mt-1">Full Clinical Dashboard & Settings</div>
            </div>
          </div>
        </ScrollSection>

        {/* CTA Banner (Scroll Reveal) */}
        <ScrollSection className="mt-16 text-center space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" variant="primary">
                Register as a Caregiver
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Caregiver Sign In
              </Button>
            </Link>
          </div>
        </ScrollSection>
      </main>

      <Footer />
    </PageTransition>
  );
}