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
  GameControllerIcon,
  PhotoAlbumIcon,
  ChartBarIcon,
  CheckIcon,
  ArrowRightIcon,
  EyeIcon,
  BellIcon,
  UserIcon,
} from '@/components/ui/Icons';

export default function LandingPage() {
  return (
    <PageTransition className="min-h-screen bg-[#FAF9F7] text-[#1E2A24] font-sans selection:bg-[#F9C5A0] selection:text-[#1E2A24]">
      {/* Floating Public Marketing Navbar */}
      <Navbar />

      {/* Animated Hero Section */}
      <section className="relative pt-10 sm:pt-16 pb-16 sm:pb-24 overflow-hidden">
        {/* Soft Ambient Floating Glows */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.3, 0.45, 0.3],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-8 left-1/2 -translate-x-1/2 w-[650px] h-[340px] bg-gradient-to-r from-[#8FC4A5]/30 via-[#FAF9F7] to-[#F9C5A0]/30 blur-3xl -z-10 rounded-full pointer-events-none"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedHero className="space-y-6 sm:space-y-8">
            {/* Tag Pill with Pulse Indicator */}
            <HeroItem>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBF5F1] border border-[#A8D7C4] text-[#1E5A47] text-xs sm:text-sm font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#2D7A62] animate-ping" />
                <SparklesIcon className="w-4 h-4 text-[#2D7A62]" />
                <span>AI Cognitive Care Platform for Indian Families</span>
              </div>
            </HeroItem>

            {/* Main Headline */}
            <HeroItem>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#1E2A24] font-outfit leading-[1.15]">
                Rekindling Memories, <br className="hidden sm:inline" />
                <span className="text-[#2D7A62] underline decoration-[#F9C5A0] decoration-wavy decoration-2 sm:decoration-4">
                  Preserving Dignity
                </span>
              </h1>
            </HeroItem>

            {/* Subtitle */}
            <HeroItem>
              <p className="max-w-2xl mx-auto text-base sm:text-xl text-[#5A6B62] leading-relaxed font-medium">
                A compassionate digital platform tailored for dementia and MCI care. Uniting a gentle, stress-free senior gaming sanctuary with real-time caregiver clinical analytics.
              </p>
            </HeroItem>

            {/* Primary Action Buttons */}
            <HeroItem>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Link href="/register" className="w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#2D7A62] text-white font-extrabold text-base sm:text-lg hover:bg-[#23634F] shadow-lg shadow-[#2D7A62]/25 hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Get Started (Free Account)</span>
                    <ArrowRightIcon className="w-5 h-5" />
                  </motion.button>
                </Link>

                <Link href="/login" className="w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white border-2 border-[#E2ECE7] text-[#1E2A24] font-bold text-base sm:text-lg hover:bg-[#FAF9F7] hover:border-[#2D7A62] transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                  >
                    <UserIcon className="w-5 h-5 text-[#2D7A62]" />
                    <span>Sign In to Portal</span>
                  </motion.button>
                </Link>
              </div>
            </HeroItem>

            {/* Key Trust Highlights */}
            <HeroItem>
              <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-4xl mx-auto text-left">
                <div className="p-4 rounded-2xl bg-white/90 backdrop-blur-sm border border-[#E2ECE7] shadow-sm hover:border-[#8FC4A5] transition-all">
                  <div className="font-extrabold text-lg sm:text-xl text-[#2D7A62] font-outfit">100% Gentle</div>
                  <div className="text-xs text-[#5A6B62] font-medium mt-0.5">No stressful timers or fail states</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/90 backdrop-blur-sm border border-[#E2ECE7] shadow-sm hover:border-[#8FC4A5] transition-all">
                  <div className="font-extrabold text-lg sm:text-xl text-[#2D7A62] font-outfit">Diopter Scaling</div>
                  <div className="text-xs text-[#5A6B62] font-medium mt-0.5">Vision calibration up to +3.0D</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/90 backdrop-blur-sm border border-[#E2ECE7] shadow-sm hover:border-[#8FC4A5] transition-all">
                  <div className="font-extrabold text-lg sm:text-xl text-[#2D7A62] font-outfit">Multi-Patient</div>
                  <div className="text-xs text-[#5A6B62] font-medium mt-0.5">Manage multiple loved ones</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/90 backdrop-blur-sm border border-[#E2ECE7] shadow-sm hover:border-[#8FC4A5] transition-all">
                  <div className="font-extrabold text-lg sm:text-xl text-[#2D7A62] font-outfit">Doctor Reports</div>
                  <div className="text-xs text-[#5A6B62] font-medium mt-0.5">Exportable MMSE cognitive trends</div>
                </div>
              </div>
            </HeroItem>
          </AnimatedHero>
        </div>
      </section>

      {/* Dual Interconnected Portals Overview (Scroll Reveal) */}
      <ScrollSection id="senior-sanctuary" className="py-16 sm:py-24 bg-white border-y border-[#E2ECE7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <Badge variant="green" size="md">Two Connected Ecosystems</Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-outfit text-[#1E2A24]">
              Designed for Both Loved One and Caregiver
            </h2>
            <p className="text-base sm:text-lg text-[#5A6B62]">
              SMARAN separates clinical management from senior engagement, providing an easy senior sanctuary and an intelligent caregiver dashboard.
            </p>
          </div>

          <ScrollStaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Senior Sanctuary Portal Card */}
            <ScrollStaggerCard>
              <Card className="h-full p-8 sm:p-10 border-2 border-[#8FC4A5] bg-[#FAFDFB] relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] border border-[#A8D7C4] flex items-center justify-center">
                      <GameControllerIcon className="w-6 h-6" />
                    </div>
                    <Badge variant="green">Senior Portal</Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-outfit text-[#1E2A24]">
                      The Senior Game Sanctuary
                    </h3>
                    <p className="text-sm sm:text-base text-[#5A6B62] leading-relaxed">
                      A warm, simplified environment designed for seniors with MCI and dementia. Seniors log in with an easy 4-digit PIN and enjoy uplifting, adaptive cognitive activities.
                    </p>
                  </div>

                  <ul className="space-y-3 pt-2">
                    <li className="flex items-center gap-3 text-sm text-[#1E2A24] font-medium">
                      <div className="w-5 h-5 rounded-full bg-[#2D7A62] text-white flex items-center justify-center text-xs shrink-0">✓</div>
                      <span><strong>Memory Match:</strong> Personal family photo recall and nostalgic memories</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-[#1E2A24] font-medium">
                      <div className="w-5 h-5 rounded-full bg-[#2D7A62] text-white flex items-center justify-center text-xs shrink-0">✓</div>
                      <span><strong>Pattern Tap:</strong> Attention training with Indian rhythmic sequences</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-[#1E2A24] font-medium">
                      <div className="w-5 h-5 rounded-full bg-[#2D7A62] text-white flex items-center justify-center text-xs shrink-0">✓</div>
                      <span><strong>Gentle Voice Assistant:</strong> Spoken reminders in English, Hindi, Kannada, Tamil</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-[#1E2A24] font-medium">
                      <div className="w-5 h-5 rounded-full bg-[#2D7A62] text-white flex items-center justify-center text-xs shrink-0">✓</div>
                      <span><strong>Zero Stress:</strong> No clinical numbers, timers, or confusing menus</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-8 border-t border-[#D5EADB] mt-8 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#5A6B62]">Accessible via Patient ID & PIN</span>
                  <Link href="/login" className="font-bold text-sm text-[#2D7A62] flex items-center gap-1.5 hover:underline">
                    Senior Sign In <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              </Card>
            </ScrollStaggerCard>

            {/* Caregiver Command Center Portal Card */}
            <ScrollStaggerCard>
              <Card id="caregiver-portal" className="h-full p-8 sm:p-10 border-2 border-[#F9C5A0] bg-[#FFFAF5] relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFF6EF] text-[#A75A24] border border-[#F9C5A0] flex items-center justify-center">
                      <ChartBarIcon className="w-6 h-6" />
                    </div>
                    <Badge variant="peach">Caregiver Portal</Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-outfit text-[#1E2A24]">
                      The Caregiver Command Center
                    </h3>
                    <p className="text-sm sm:text-base text-[#5A6B62] leading-relaxed">
                      Comprehensive clinical dashboard giving family members and caregivers reassurance, actionable cognitive tracking, and multi-patient management.
                    </p>
                  </div>

                  <ul className="space-y-3 pt-2">
                    <li className="flex items-center gap-3 text-sm text-[#1E2A24] font-medium">
                      <div className="w-5 h-5 rounded-full bg-[#A75A24] text-white flex items-center justify-center text-xs shrink-0">✓</div>
                      <span><strong>Multi-Patient Switcher:</strong> Monitor and switch across multiple loved ones</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-[#1E2A24] font-medium">
                      <div className="w-5 h-5 rounded-full bg-[#A75A24] text-white flex items-center justify-center text-xs shrink-0">✓</div>
                      <span><strong>Cognitive Velocity Trends:</strong> Reaction times, visual recall, and MMSE scores</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-[#1E2A24] font-medium">
                      <div className="w-5 h-5 rounded-full bg-[#A75A24] text-white flex items-center justify-center text-xs shrink-0">✓</div>
                      <span><strong>Reminders & Meds:</strong> Schedule spoken audio cues and hydration reminders</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm text-[#1E2A24] font-medium">
                      <div className="w-5 h-5 rounded-full bg-[#A75A24] text-white flex items-center justify-center text-xs shrink-0">✓</div>
                      <span><strong>Safety Alerts:</strong> Instant notifications for missed routines or cognitive drops</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-8 border-t border-[#FCDDC8] mt-8 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#5A6B62]">Secure JWT Authentication & RBAC</span>
                  <Link href="/register" className="font-bold text-sm text-[#A75A24] flex items-center gap-1.5 hover:underline">
                    Create Caregiver Account <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              </Card>
            </ScrollStaggerCard>
          </ScrollStaggerGrid>
        </div>
      </ScrollSection>

      {/* How It Works Section (Scroll Reveal) */}
      <ScrollSection id="how-it-works" className="py-16 sm:py-24 bg-[#FAF9F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <Badge variant="peach" size="md">Simple 3-Step Setup</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-[#1E2A24]">
              How SMARAN Works
            </h2>
            <p className="text-base text-[#5A6B62]">
              Get started in under 3 minutes with zero medical complexity.
            </p>
          </div>

          <ScrollStaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollStaggerCard>
              <div className="h-full p-8 rounded-3xl bg-white border-2 border-[#E2ECE7] shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] font-black text-xl font-outfit flex items-center justify-center border border-[#A8D7C4]">
                  1
                </div>
                <h3 className="text-xl font-bold font-outfit text-[#1E2A24]">
                  Caregiver Registers & Links Loved One
                </h3>
                <p className="text-sm text-[#5A6B62] leading-relaxed">
                  Create your caregiver profile, then choose to create a new profile for your loved one or link an already registered patient ID.
                </p>
              </div>
            </ScrollStaggerCard>

            <ScrollStaggerCard>
              <div className="h-full p-8 rounded-3xl bg-white border-2 border-[#E2ECE7] shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FFF6EF] text-[#A75A24] font-black text-xl font-outfit flex items-center justify-center border border-[#F9C5A0]">
                  2
                </div>
                <h3 className="text-xl font-bold font-outfit text-[#1E2A24]">
                  Vision & Language Calibration
                </h3>
                <p className="text-sm text-[#5A6B62] leading-relaxed">
                  Set comfortable diopter text scaling (+0.0D to +3.0D), preferred Indian language, and upload cherished family photos.
                </p>
              </div>
            </ScrollStaggerCard>

            <ScrollStaggerCard>
              <div className="h-full p-8 rounded-3xl bg-white border-2 border-[#E2ECE7] shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF6F0] text-[#1E5A47] font-black text-xl font-outfit flex items-center justify-center border border-[#B5DEC6]">
                  3
                </div>
                <h3 className="text-xl font-bold font-outfit text-[#1E2A24]">
                  Daily Joy & Clinical Peace of Mind
                </h3>
                <p className="text-sm text-[#5A6B62] leading-relaxed">
                  Your loved one plays soothing daily games with gentle voice prompts. You monitor longitudinal trends and share doctor reports.
                </p>
              </div>
            </ScrollStaggerCard>
          </ScrollStaggerGrid>
        </div>
      </ScrollSection>

      {/* Clinical Impact & Indian Context (Scroll Reveal) */}
      <ScrollSection id="clinical-impact" className="py-16 sm:py-20 bg-white border-t border-[#E2ECE7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2D7A62] rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <Badge variant="peach">Culturally Rooted Care</Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit leading-tight">
                Rooted in Nostalgia, Backed by Cognitive Science
              </h2>
              <p className="text-sm sm:text-base text-[#E0F2E8] leading-relaxed">
                Traditional cognitive apps feature Western symbols and fast-paced pressure. SMARAN is built ground-up with Indian cultural icons (Kuthuvilakku, Brass Diyas, Temple Gardens, Diwali celebrations) to trigger vivid episodic recall.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <Link href="/register" className="w-full sm:w-auto">
                <Button size="lg" variant="peach">
                  Create Caregiver Account
                </Button>
              </Link>
              <Link href="/login" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                  Portal Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </ScrollSection>

      <Footer />
    </PageTransition>
  );
}