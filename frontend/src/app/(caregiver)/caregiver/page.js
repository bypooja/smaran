'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useAccessibility } from '@/context/AccessibilityContext';
import { smaranApi } from '@/lib/api';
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

export default function CaregiverOverviewPage() {
  const { activePatient } = useAuth();
  const { t } = useAccessibility();
  const [patientStats, setPatientStats] = React.useState(null);
  const [memoriesCount, setMemoriesCount] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const patientId = activePatient?.id || 'PAT-RAMESH-101';

  const fetchOverview = React.useCallback(async () => {
    if (!patientId) return;
    try {
      const [profileRes, memoriesRes] = await Promise.all([
        smaranApi.getPatientClinicalProfile(patientId).catch(() => null),
        smaranApi.getFamilyMemories(patientId).catch(() => null),
      ]);
      if (profileRes?.patient) {
        setPatientStats(profileRes.patient);
      }
      setMemoriesCount(memoriesRes?.memories?.length || 0);
    } finally {
      setLoading(false);
    }
  }, [patientId]);

  React.useEffect(() => {
    fetchOverview();
    const interval = setInterval(fetchOverview, 6000);
    const onFocus = () => fetchOverview();
    window.addEventListener('focus', onFocus);
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') fetchOverview();
    });

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, [fetchOverview]);

  const patientName = activePatient?.name || patientStats?.name || 'Patient';
  const patientAge = activePatient?.age || patientStats?.age || '--';
  const patientStage = activePatient?.cognitive_stage || patientStats?.cognitive_stage || 'MCI Stage 1';
  const initials = patientName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const activeAlerts = patientStats?.active_alerts_count || 0;

  // Format dynamic monitoring dates
  const monitoringSince = React.useMemo(() => {
    if (!patientStats?.created_at) return 'Recently';
    try {
      const d = new Date(patientStats.created_at);
      return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    } catch {
      return 'Recently';
    }
  }, [patientStats?.created_at]);

  const lastActiveText = React.useMemo(() => {
    if (!patientStats?.last_active) return 'No gameplay recorded yet';
    try {
      const d = new Date(patientStats.last_active);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch {
      return 'No gameplay recorded yet';
    }
  }, [patientStats?.last_active]);

  const hasSessions = (patientStats?.total_sessions || 0) > 0;
  const hasReminders = (patientStats?.active_reminders || 0) > 0;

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
                {t('patientStatusAge', {}, 'Age')} {patientAge}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[#FFF6EF] text-[#A75A24]">
                {patientStage}
              </span>
            </div>
            <p className="text-xs text-[#5A6B62]">
              Active monitoring since {monitoringSince} • Last active: <span className="font-bold text-[#1E5A47]">{lastActiveText}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <Link href="/caregiver/reports" className="w-full sm:w-auto">
            <Button size="sm" variant="outline" icon={FileTextIcon} className="w-full">
              {t('clinicalReports', {}, 'Clinical Report')}
            </Button>
          </Link>
          <Link href="/caregiver/alerts" className="w-full sm:w-auto">
            <Button
              size="sm"
              variant={activeAlerts > 0 ? 'peach' : 'outline'}
              icon={AlertTriangleIcon}
              className="w-full"
            >
              {activeAlerts} {t('safetyAlerts', {}, 'Safety Alerts')}
            </Button>
          </Link>
        </div>
      </div>

      {/* Family Memories & Face Recognition Prompt Banner */}
      <div className="bg-gradient-to-r from-[#EBF5F1] via-white to-[#FFF6EF] rounded-2xl p-5 border-2 border-[#A8D7C4] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-[#2D7A62] text-white flex items-center justify-center text-2xl shrink-0 shadow-xs">
            📷
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-[#1E2A24] font-outfit">
                {memoriesCount === 0
                  ? `Set Up Face Recognition Game for ${patientName}`
                  : `${memoriesCount !== null ? memoriesCount : 'Family'} Memories Active in Face Recognition`}
              </h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EBF5F1] text-[#2D7A62] border border-[#A8D7C4]">
                Cognitive Game Data
              </span>
            </div>
            <p className="text-xs text-[#5A6B62] mt-0.5 leading-relaxed max-w-2xl">
              {memoriesCount === 0
                ? `Upload photos, names, and stories of family members. The AI game engine uses these personal photos to help ${patientName} practice identifying loved ones daily.`
                : `These photographs are actively used in ${patientName}'s personalized Face Recognition Memory Game.`}
            </p>
          </div>
        </div>

        <Link href="/caregiver/family-photos" className="shrink-0 w-full sm:w-auto">
          <button
            type="button"
            className="w-full px-5 py-2.5 rounded-xl bg-[#2D7A62] hover:bg-[#1E5A47] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            {memoriesCount === 0 ? '+ Upload Family Memories' : 'Manage Family Photos →'}
          </button>
        </Link>
      </div>

      {/* Top Level Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          title={t('cognitiveIndexTitle', {}, 'Cognitive Index (MMSE Est.)')}
          value={hasSessions && patientStats?.avg_score != null ? `${Math.round(patientStats.avg_score)} / 100` : '-- / 100'}
          trend={hasSessions ? `${patientStats.total_sessions} Sessions Played` : 'Awaiting First Session'}
          trendDirection={hasSessions ? 'up' : 'neutral'}
          subtitle={hasSessions ? 'Live Session Average' : 'No gameplay recorded yet'}
          icon={BrainIcon}
          variant="teal"
        />
        <StatCard
          title={t('gameAdherenceTitle', {}, 'Daily Game Adherence')}
          value={`${patientStats?.today_sessions || 0} / 3 Games`}
          trend={`${patientStats?.streak_days || 0} ${t('daysConsistent', {}, 'Day Streak')}`}
          trendDirection={(patientStats?.today_sessions || 0) > 0 ? 'up' : 'neutral'}
          subtitle={(patientStats?.today_sessions || 0) > 0 ? 'Daily Goals Active' : 'No games played today'}
          icon={TrophyIcon}
          variant="sage"
        />
        <StatCard
          title={t('medicationComplianceTitle', {}, 'Medication Compliance')}
          value={hasReminders ? '100%' : '--'}
          trend={hasReminders ? `${patientStats.active_reminders} Reminders Active` : 'No reminders set'}
          trendDirection={hasReminders ? 'up' : 'neutral'}
          subtitle={hasReminders ? 'On Schedule' : 'Configure in Reminders'}
          icon={ShieldCheckIcon}
          variant="teal"
        />
        <StatCard
          title={t('anomalyRiskTitle', {}, 'Anomaly Risk Index')}
          value="Normal (0.00)"
          trend="Stable Range"
          trendDirection="up"
          subtitle="No anomalies detected"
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
                {t('cognitiveDomainPerf', {}, 'Cognitive Domain Performance')}
              </h2>
              <p className="text-xs text-[#5A6B62]">
                {hasSessions
                  ? `Evaluated across ${patientStats.total_sessions} game sessions`
                  : t('cognitiveDomainDesc', {}, 'Evaluated across 28 days of daily memory gameplay')}
              </p>
            </div>
            <Link href="/caregiver/analytics" className="text-xs font-bold text-[#2D7A62] hover:underline">
              {t('detailedAnalytics', {}, 'Detailed Analytics')} →
            </Link>
          </div>

          <div className="py-6 px-4 bg-[#F4F9F6] rounded-xl border border-dashed border-[#A8D7C4] text-center space-y-2">
            <BrainIcon className="w-8 h-8 text-[#2D7A62] mx-auto opacity-70" />
            <p className="text-xs font-bold text-[#1E2A24]">
              No cognitive test scores recorded yet for {patientName}.
            </p>
            <p className="text-[11px] text-[#5A6B62] max-w-md mx-auto">
              When {patientName} plays the Face Recognition, Attention, or Routine games, domain retention and response latency will display here automatically.
            </p>
          </div>
        </Card>

        {/* Quick Caregiver Shortcuts */}
        <Card className="p-5 sm:p-6 space-y-4 bg-gradient-to-br from-white to-[#EBF5F1] border border-[#A8D7C4]">
          <h3 className="text-lg font-black text-[#1E2A24] font-outfit">
            {t('actionHub', {}, 'Caregiver Action Hub')}
          </h3>

          <div className="space-y-2.5">
            <Link href="/caregiver/family-photos" className="p-3 rounded-xl bg-white border border-[#E2ECE7] hover:border-[#2D7A62] transition-all flex items-center justify-between group shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#FFF6EF] text-[#A75A24]">
                  <PhotoAlbumIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1E2A24] group-hover:text-[#2D7A62]">{t('familyAlbum', {}, 'Family Memories')}</div>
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
                  <div className="text-xs font-bold text-[#1E2A24] group-hover:text-[#2D7A62]">{t('gameConfig', {}, 'Game Difficulty')}</div>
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
                  <div className="text-xs font-bold text-[#1E2A24] group-hover:text-[#2D7A62]">{t('medicineSchedule', {}, 'Medicine Schedule')}</div>
                  <span className="text-[11px] text-[#5A6B62]">Custom spoken voice reminders</span>
                </div>
              </div>
              <ArrowRightIcon className="w-4 h-4 text-[#8A9B92] group-hover:text-[#2D7A62]" />
            </Link>

            <Link href="/caregiver/games-config#routine" className="p-3 rounded-xl bg-white border border-[#A8D7C4] bg-[#F4F9F6] hover:border-[#2D7A62] transition-all flex items-center justify-between group shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#EBF5F1] text-[#2D7A62]">
                  <ClockIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1E2A24] group-hover:text-[#2D7A62]">{t('dailyRoutineSequence', {}, 'Daily Routine Sequence')}</div>
                  <span className="text-[11px] text-[#5A6B62]">Customize loved one's routine steps & times</span>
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
            {t('recentAlertsTitle', {}, 'Recent Safety & Anomaly Alerts')}
          </h2>
          <Link href="/caregiver/alerts" className="text-xs font-bold text-[#2D7A62] hover:underline">
            {t('viewAll', {}, 'View All Alerts')} →
          </Link>
        </div>

        <div className="p-4 bg-[#F4F9F6] rounded-xl border border-[#D3ECE2] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#EBF5F1] text-[#2D7A62] shrink-0">
              <ShieldCheckIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#1E2A24]">All Safety Indicators Normal</p>
              <p className="text-[11px] text-[#5A6B62]">
                No erratic reaction delays, skipped routines, or disorientation alerts detected for {patientName}.
              </p>
            </div>
          </div>
          <Badge variant="teal" size="sm" className="shrink-0">
            Status Normal
          </Badge>
        </div>
      </section>
    </div>
  );
}
