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
  HeartIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  CheckIcon,
  ArrowRightIcon,
} from '@/components/ui/Icons';

export default function ClinicalImpactPage() {
  const pillars = [
    {
      title: 'Culture-Bound Cognitive Stimulation',
      desc: 'Reminiscence therapy grounded in familiar cultural motifs—such as regional festivities, traditional kitchenware, and devotional hymns—triggers robust neural pathways resistant to early neurodegeneration.',
    },
    {
      title: 'Adaptive Difficulty Gradient',
      desc: 'Our machine learning engine dynamically adjusts stimulus velocity and difficulty based on daily cognitive fluctuations, preventing both boredom and cognitive fatigue.',
    },
    {
      title: 'Diopter & Sensory Calibrated UI',
      desc: 'Presbyopia, cataracts, and visual agnosia are directly accounted for with mathematical contrast ratios (WCAG AAA compliant) and scalable typography up to +3.0 diopters.',
    },
    {
      title: 'Caregiver Stress Mitigation',
      desc: 'By automating repetitive memory cues and providing longitudinal trajectory charts, SMARAN significantly reduces caregiver burnout and anxiety.',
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
              <span>Evidence & Impact</span>
            </div>
          </HeroItem>

          <HeroItem>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-outfit text-[#1E2A24] tracking-tight">
              Clinical Foundations of SMARAN
            </h1>
          </HeroItem>

          <HeroItem>
            <p className="text-base sm:text-lg text-[#5A6B62] leading-relaxed">
              Integrating evidence-based reminiscence therapy with non-pharmacological cognitive training for Indian seniors with MCI and Alzheimer’s disease.
            </p>
          </HeroItem>
        </AnimatedHero>

        {/* Impact Pillars Grid (Scroll Reveal) */}
        <ScrollStaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" staggerDelay={0.12}>
          {pillars.map((item, idx) => (
            <ScrollStaggerCard key={item.title}>
              <Card className="h-full p-8 border-2 border-[#E2ECE7] bg-white shadow-sm space-y-4 hover:border-[#8FC4A5] transition-all">
                <div className="w-10 h-10 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] flex items-center justify-center font-bold font-outfit text-base border border-[#A8D7C4]">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold font-outfit text-[#1E2A24]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5A6B62] leading-relaxed">
                  {item.desc}
                </p>
              </Card>
            </ScrollStaggerCard>
          ))}
        </ScrollStaggerGrid>

        {/* Clinical Statistics Banner (Scroll Reveal) */}
        <ScrollSection className="p-8 sm:p-12 rounded-3xl bg-[#2D7A62] text-white shadow-xl space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-outfit">
              Addressing Dementia Care in India
            </h2>
            <p className="text-sm text-[#E0F2E8]">
              Over 8.8 million elderly individuals in India live with dementia. SMARAN is built to bridge the care gap with accessible home-based technology.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="p-6 rounded-2xl bg-[#24624F] border border-[#8FC4A5]/30 shadow-xs">
              <div className="text-3xl font-black font-outfit text-[#F9C5A0]">8.8M+</div>
              <div className="text-xs text-[#E0F2E8] mt-1 font-medium">Indians affected by dementia</div>
            </div>
            <div className="p-6 rounded-2xl bg-[#24624F] border border-[#8FC4A5]/30 shadow-xs">
              <div className="text-3xl font-black font-outfit text-[#F9C5A0]">4 Languages</div>
              <div className="text-xs text-[#E0F2E8] mt-1 font-medium">English, Hindi, Kannada, Tamil</div>
            </div>
            <div className="p-6 rounded-2xl bg-[#24624F] border border-[#8FC4A5]/30 shadow-xs">
              <div className="text-3xl font-black font-outfit text-[#F9C5A0]">0 Stress</div>
              <div className="text-xs text-[#E0F2E8] mt-1 font-medium">Gentle positive reinforcement</div>
            </div>
          </div>
        </ScrollSection>

        {/* CTA Banner (Scroll Reveal) */}
        <ScrollSection className="mt-16 text-center space-y-4">
          <Link href="/register">
            <Button size="lg" variant="peach">
              Begin Free Personalized Care Sanctuary
            </Button>
          </Link>
        </ScrollSection>
      </main>

      <Footer />
    </PageTransition>
  );
}