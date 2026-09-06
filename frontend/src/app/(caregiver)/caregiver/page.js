'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Button, Card, Badge, ProgressBar } from '@/components/ui/Button';
import { StatCard } from '@/components/ui/StatCard';
import {
  BrainIcon,
  AlertTriangleIcon,
  ShieldCheckIcon,
  HeartIcon,
  ClockIcon,
  ArrowRightIcon,
  PhotoAlbumIcon,
  FileTextIcon,
  TrophyIcon,
} from '@/components/ui/Icons';
import { mockData } from '@/lib/api';

export default function CaregiverOverviewPage() {
  const { activePatient } = useAuth();

  const patientName = activePatient?.name || 'Ramachandra Rao';
  const patientAge = activePatient?.age || 76;
  const patientStage = activePatient?.cognitive_stage || 'MCI Stage 1';
  const initials = patientName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Patient Status Hero Card */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border-2 border-[#A8D7C4] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] border-2 border-[#2D7A62] flex items-center justify-center font-black text-xl font-outfit shrink-0">
            {initials}
          </div>
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-[#1E2A24] font-outfit">
                {patientName}
              </h1>
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[#EBF5F1] text-[#1E5A47]">
                Age {patientAge}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[#FFF6EF] text-[#A75A24]">
                {patientStage}
              </span>
            </div>
            <p className="text-xs text-[#5A6B62]">
              Active monitoring since Jan 2026 • Last active: <span className="font-bold text-[#1E5A47]">Today at 09:15 AM</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <Link href="/caregiver/reports" className="w-full sm:w-auto">
            <Button size="sm" variant="outline" icon={FileTextIcon} className="w-full">
              Clinical Report
            </Button>
          </Link>
          <Link href="/caregiver/alerts" className="w-full sm:w-auto">
            <Button size="sm" variant="peach" icon={AlertTriangleIcon} className="w-full">
              2 Safety Alerts
            </Button>
          </Link>
        </div>
      </div>

      {/* Top Level Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          title="Cognitive Index (MMSE Est.)"
          value="78 / 100"
          trend="+4% this month"
          trendDirection="up"
          subtitle="MCI Stable"
          icon={BrainIcon}
          variant="teal"
        />
        <StatCard
          title="Daily Game Adherence"
          value="2 / 3 Games"
          trend="14 Day Streak"
          trendDirection="up"
          subtitle="Morning Done"
          icon={TrophyIcon}
          variant="sage"
        />
        <StatCard
          title="Medication Compliance"
          value="100%"
          trend="On Schedule"
          trendDirection="up"
          subtitle="BP Pill Taken"
          icon={ShieldCheckIcon}
          variant="teal"
        />
        <StatCard
          title="Anomaly Risk Index"
          value="Low (0.12)"
          trend="Stable Range"
          trendDirection="up"
          subtitle="Velocity steady"
          icon={HeartIcon}
          variant="peach"
        />
      </div>

      {/* Middle Section: Cognitive Domains + Quick Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cognitive Domain Breakdown */}
        <Card className="lg:col-span-2 p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#E2ECE7] pb-3">
            <div>
              <h2 className="text-lg font-black text-[#1E2A24] font-outfit">
                Cognitive Domain Performance
              </h2>
              <p className="text-xs text-[#5A6B62]">Evaluated across 28 days of daily memory gameplay</p>
            </div>
            <Link href="/caregiver/analytics" className="text-xs font-bold text-[#2D7A62] hover:underline">
              Detailed Analytics →
            </Link>
          </div>

          <div className="space-y-3.5">
            {(mockData?.cognitiveDomains || mockData?.cognitiveScores || []).map((domain) => (
              <div key={domain.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#1E2A24]">{domain.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#2E7D32] bg-[#E8F5E9] px-2 py-0.5 rounded-full">
                      {domain.trend}
                    </span>
                    <span className="text-xs font-black text-[#1E5A47]">{domain.score}%</span>
                  </div>
                </div>
                <ProgressBar
                  progress={domain.score}
                  color={domain.score >= 80 ? 'teal' : domain.score >= 70 ? 'sage' : 'peach'}
                  height="h-2"
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Caregiver Shortcuts */}
        <Card className="p-5 sm:p-6 space-y-4 bg-gradient-to-br from-white to-[#EBF5F1] border border-[#A8D7C4]">
          <h3 className="text-lg font-black text-[#1E2A24] font-outfit">
            Caregiver Action Hub
          </h3>

          <div className="space-y-2.5">
            <Link href="/caregiver/family-photos" className="p-3 rounded-xl bg-white border border-[#E2ECE7] hover:border-[#2D7A62] transition-all flex items-center justify-between group shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#FFF6EF] text-[#A75A24]">
                  <PhotoAlbumIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1E2A24] group-hover:text-[#2D7A62]">Family Memories</div>
                  <span className="text-[11px] text-[#5A6B62]">Upload photos & voice stories</span>
                </div>
              </div>
              <ArrowRightIcon className="w-4 h-4 text-[#8A9B92] group-hover:text-[#2D7A62]" />
            </Link>

            <Link href="/caregiver/games-config" className="p-3 rounded-xl bg-white border border-[#E2ECE7] hover:border-[#2D7A62] transition-all flex items-center justify-between group shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#EBF5F1] text-[#2D7A62]">
                  <BrainIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1E2A24] group-hover:text-[#2D7A62]">Game Difficulty</div>
                  <span className="text-[11px] text-[#5A6B62]">Card grid size & audio speeds</span>
                </div>
              </div>
              <ArrowRightIcon className="w-4 h-4 text-[#8A9B92] group-hover:text-[#2D7A62]" />
            </Link>

            <Link href="/caregiver/reminders" className="p-3 rounded-xl bg-white border border-[#E2ECE7] hover:border-[#2D7A62] transition-all flex items-center justify-between group shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#FFF3E0] text-[#E65100]">
                  <ClockIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1E2A24] group-hover:text-[#2D7A62]">Medicine Schedule</div>
                  <span className="text-[11px] text-[#5A6B62]">Custom spoken voice reminders</span>
                </div>
              </div>
              <ArrowRightIcon className="w-4 h-4 text-[#8A9B92] group-hover:text-[#2D7A62]" />
            </Link>
          </div>
        </Card>
      </div>

      {/* Recent Real-Time Alerts */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#1E2A24] font-outfit">
            Recent Safety & Anomaly Alerts
          </h2>
          <Link href="/caregiver/alerts" className="text-xs font-bold text-[#2D7A62] hover:underline">
            View All Alerts →
          </Link>
        </div>

        <div className="space-y-2.5">
          {(mockData?.alerts || []).map((alert) => (
            <Card
              key={alert.id}
              className={`p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl ${
                alert.resolved
                  ? 'bg-white border-[#E2ECE7] opacity-80'
                  : alert.severity === 'high'
                  ? 'bg-[#FFEBEE] border-[#FFCDD2]'
                  : 'bg-[#FFF6EF] border-[#F9C5A0]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2.5 rounded-xl shrink-0 ${
                  alert.resolved ? 'bg-[#EBF5F1] text-[#2D7A62]' : 'bg-[#FFF3E0] text-[#E65100]'
                }`}>
                  <AlertTriangleIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="text-xs sm:text-sm font-bold text-[#1E2A24]">{alert.title}</h3>
                    <Badge variant={alert.resolved ? 'success' : 'warning'} size="sm">
                      {alert.resolved ? 'Resolved' : 'Active Notice'}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#5A6B62]">{alert.desc}</p>
                  <span className="text-[10px] text-[#8A9B92] mt-0.5 block">{alert.time}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <Button size="sm" variant={alert.resolved ? 'outline' : 'primary'}>
                  {alert.resolved ? 'View History' : 'Acknowledge'}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}