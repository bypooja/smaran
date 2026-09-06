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
  GameControllerIcon,
  PhotoAlbumIcon,
  SparklesIcon,
  HeartIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  CheckIcon,
  EyeIcon,
  BellIcon,
} from '@/components/ui/Icons';

export default function SeniorSanctuaryInfoPage() {
  const games = [
    {
      title: 'Family Memory Match',
      tag: 'Episodic Memory',
      desc: 'Seniors look at real family photographs (such as grandchildren graduation, wedding anniversaries) and gently recall familiar faces and relationships.',
      highlight: 'Culturally tailored Indian family tree recognition',
    },
    {
      title: 'Indian Pattern Tap',
      tag: 'Attention & Focus',
      desc: 'Gentle auditory and visual rhythm patterns inspired by Indian classical beats and devotional temple sounds that improve sustained alertness.',
      highlight: 'Soothing chimes with zero stressful countdown timers',
    },
    {
      title: 'Daily Routine Sequencer',
      tag: 'Executive Function',
      desc: 'Arranges daily morning, afternoon, and evening routines (like brushing, Puja, morning tea, taking medicines) into gentle logical steps.',
      highlight: 'Reinforces daily living skills & reduces anxiety',
    },
    {
      title: 'Cultural Object Recognition',
      tag: 'Semantic Recall',
      desc: 'Nostalgic everyday Indian heritage items like Brass Diyas, Clay Kulhad cups, Puja Bells, and Mysore Silk to rekindle tactile memories.',
      highlight: 'Multi-lingual prompts in Hindi, Kannada, Tamil & English',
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
              <span>Senior Experience</span>
            </div>
          </HeroItem>

          <HeroItem>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-outfit text-[#1E2A24] tracking-tight">
              The Senior Game Sanctuary
            </h1>
          </HeroItem>

          <HeroItem>
            <p className="text-base sm:text-lg text-[#5A6B62] leading-relaxed">
              A serene, comforting digital sanctuary specifically crafted for elders experiencing mild memory loss or early-stage dementia.
            </p>
          </HeroItem>
        </AnimatedHero>

        {/* Feature Highlights Grid (Scroll Reveal) */}
        <ScrollStaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" staggerDelay={0.12}>
          {games.map((game, idx) => (
            <ScrollStaggerCard key={game.title}>
              <Card className="h-full p-8 border-2 border-[#E2ECE7] bg-white shadow-sm flex flex-col justify-between space-y-6 hover:border-[#8FC4A5] transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant={idx % 2 === 0 ? 'green' : 'peach'}>{game.tag}</Badge>
                    <span className="text-xs font-bold text-[#8FC4A5]">Adaptive AI Pace</span>
                  </div>
                  <h3 className="text-xl font-bold font-outfit text-[#1E2A24]">
                    {game.title}
                  </h3>
                  <p className="text-sm text-[#5A6B62] leading-relaxed">
                    {game.desc}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#EBF5F1] border border-[#A8D7C4] text-xs font-bold text-[#1E5A47] flex items-center gap-2">
                  <CheckIcon className="w-4 h-4 text-[#2D7A62] shrink-0" />
                  <span>{game.highlight}</span>
                </div>
              </Card>
            </ScrollStaggerCard>
          ))}
        </ScrollStaggerGrid>

        {/* Elderly Accessibility Pillars (Scroll Reveal) */}
        <ScrollSection className="p-8 sm:p-12 rounded-3xl bg-[#EBF6F0] border-2 border-[#B5DEC6] space-y-8 shadow-sm">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-outfit text-[#1E5A47]">
              Engineered for Cognitive Comfort
            </h2>
            <p className="text-sm text-[#5A6B62]">
              Standard apps frustrate seniors with small text and rapid timers. SMARAN is built differently.
            </p>
          </div>

          <ScrollStaggerGrid className="grid grid-cols-1 sm:grid-cols-3 gap-6" staggerDelay={0.1}>
            <ScrollStaggerCard>
              <div className="h-full p-6 rounded-2xl bg-white border border-[#A8D7C4] space-y-2 text-center shadow-xs">
                <div className="font-bold text-[#2D7A62] text-lg font-outfit">Large Touch Targets</div>
                <p className="text-xs text-[#5A6B62]">48px+ generous button surfaces designed for tremors or arthritic fingertips.</p>
              </div>
            </ScrollStaggerCard>

            <ScrollStaggerCard>
              <div className="h-full p-6 rounded-2xl bg-white border border-[#A8D7C4] space-y-2 text-center shadow-xs">
                <div className="font-bold text-[#2D7A62] text-lg font-outfit">Gentle Soundscapes</div>
                <p className="text-xs text-[#5A6B62]">Synthesized soft bell chimes without jarring electronic beeps or error buzzers.</p>
              </div>
            </ScrollStaggerCard>

            <ScrollStaggerCard>
              <div className="h-full p-6 rounded-2xl bg-white border border-[#A8D7C4] space-y-2 text-center shadow-xs">
                <div className="font-bold text-[#2D7A62] text-lg font-outfit">Zero Failure Modes</div>
                <p className="text-xs text-[#5A6B62]">Every attempt receives positive reinforcement, protecting self-esteem and dignity.</p>
              </div>
            </ScrollStaggerCard>
          </ScrollStaggerGrid>
        </ScrollSection>

        {/* Login Action Banner (Scroll Reveal) */}
        <ScrollSection className="mt-16 text-center space-y-4">
          <p className="text-sm font-semibold text-[#5A6B62]">
            Does your loved one already have a Patient ID and 4-digit PIN?
          </p>
          <Link href="/login">
            <Button size="lg" variant="primary" icon={GameControllerIcon}>
              Launch Senior Sanctuary Portal
            </Button>
          </Link>
        </ScrollSection>
      </main>

      <Footer />
    </PageTransition>
  );
}