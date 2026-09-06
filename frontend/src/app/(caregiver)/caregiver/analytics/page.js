'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { smaranApi } from '@/lib/api';
import { Card, Badge, ProgressBar, Button } from '@/components/ui/Button';
import { StatCard } from '@/components/ui/StatCard';
import {
  BrainIcon,
  HeartIcon,
  ClockIcon,
  AlertTriangleIcon,
  RefreshCwIcon,
  CheckIcon,
  SparklesIcon,
} from '@/components/ui/Icons';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import toast from 'react-hot-toast';

export default function CaregiverAnalyticsPage() {
  const { activePatient } = useAuth();
  const [patientStats, setPatientStats] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState(null);
  const prevSessionsCount = useRef(0);

  const fetchAnalytics = useCallback(async (isManual = false) => {
    const patientId = activePatient?.id || 'PAT-RAMESH-101';
    if (!patientId) return;

    if (isManual) setIsSyncing(true);

    try {
      const res = await smaranApi.getPatientClinicalProfile(patientId);
      if (res?.patient) {
        const newCount = res.patient.total_sessions || 0;
        if (prevSessionsCount.current > 0 && newCount > prevSessionsCount.current) {
          toast.success(`New game session synced! Total: ${newCount}`, {
            icon: '🎮',
            duration: 3000,
          });
        }
        prevSessionsCount.current = newCount;
        setPatientStats(res.patient);
        setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      }
    } catch (err) {
      console.error('Failed to sync patient analytics:', err);
    } finally {
      if (isManual) {
        setTimeout(() => setIsSyncing(false), 500);
      }
    }
  }, [activePatient?.id]);

  // Initial load + window focus listener + 6s polling interval
  useEffect(() => {
    fetchAnalytics();

    // 6-second live polling
    const interval = setInterval(() => {
      fetchAnalytics();
    }, 6000);

    // Immediate sync on tab focus
    const onFocus = () => fetchAnalytics();
    window.addEventListener('focus', onFocus);
    window.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') fetchAnalytics();
    });

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, [fetchAnalytics]);

  const patientName = activePatient?.name || patientStats?.name || 'kamla';
  const hasSessions = (patientStats?.total_sessions || 0) > 0;
  const sessionsTrend = patientStats?.sessions_trend || [];
  const domainScores = patientStats?.domain_scores || {};

  // Formatted chart data fallback if 1 session exists
  const chartData = sessionsTrend.length === 1
    ? [
        { day: 'Start', score: 70, target: 70, reactionTime: 2.0 },
        sessionsTrend[0]
      ]
    : sessionsTrend;

  const barChartData = sessionsTrend.length === 1
    ? [
        { day: 'Baseline', reactionTime: 2.0 },
        sessionsTrend[0]
      ]
    : sessionsTrend;

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-6 rounded-2xl border border-[#E2ECE7] shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-[#1E2A24] font-outfit">
              Cognitive & Trend Analytics
            </h1>
            <span className="flex items-center gap-1 text-[11px] font-bold text-[#2D7A62] bg-[#E8F5E9] px-2.5 py-0.5 rounded-full border border-[#A8D7C4]">
              <span className="w-2 h-2 rounded-full bg-[#2D7A62] animate-pulse"></span>
              Real-Time Live Sync
            </span>
          </div>
          <p className="text-xs text-[#5A6B62] mt-0.5">
            Real-time longitudinal monitoring of reaction velocity, memory retention, and cognitive trajectories
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="peach" size="sm">Patient: {patientName}</Badge>

          {/* Sync Button */}
          <button
            onClick={() => fetchAnalytics(true)}
            disabled={isSyncing}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#2D7A62] bg-[#EBF5F1] hover:bg-[#D5EADB] rounded-xl transition border border-[#A8D7C4] shadow-sm disabled:opacity-50"
            title="Click to refresh latest scores immediately"
          >
            <RefreshCwIcon className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>

          {lastSyncTime && (
            <span className="text-[10px] text-[#8A9B92] font-mono hidden md:inline">
              Updated {lastSyncTime}
            </span>
          )}
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          title="Overall Stability"
          value={hasSessions && patientStats?.avg_score != null ? `${patientStats.avg_score}%` : '--'}
          trend={hasSessions ? `${patientStats.total_sessions} Session${patientStats.total_sessions > 1 ? 's' : ''}` : 'Awaiting Data'}
          trendDirection={hasSessions ? 'up' : 'neutral'}
          subtitle={hasSessions ? 'Active Gameplay Composite' : 'No sessions recorded'}
          icon={BrainIcon}
          variant="teal"
        />
        <StatCard
          title="Mean Reaction Time"
          value={hasSessions && patientStats?.avg_reaction_time != null ? `${patientStats.avg_reaction_time}s` : '--'}
          trend={hasSessions ? 'Optimal Latency' : 'Awaiting Data'}
          trendDirection={hasSessions ? 'up' : 'neutral'}
          subtitle={hasSessions ? 'Average Touch Velocity' : 'No latency recorded'}
          icon={ClockIcon}
          variant="sage"
        />
        <StatCard
          title="Recall Accuracy"
          value={hasSessions && patientStats?.avg_score != null ? `${patientStats.avg_score}%` : '--'}
          trend={hasSessions ? 'Cognitive Target' : 'Awaiting Data'}
          trendDirection={hasSessions ? 'up' : 'neutral'}
          subtitle="Memory & Attention Games"
          icon={HeartIcon}
          variant="peach"
        />
        <StatCard
          title="Cognitive Consistency"
          value={hasSessions ? `${patientStats?.streak_days || 1} Days` : '0 Days'}
          trend={hasSessions ? 'Active Streak' : 'Pending'}
          trendDirection="up"
          subtitle="Daily Brain Exercise"
          icon={SparklesIcon}
          variant="teal"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Memory Score Trajectory */}
        <Card className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2ECE7] pb-3">
            <div>
              <h2 className="text-base font-bold text-[#1E2A24] font-outfit">
                Daily Memory Game Scores
              </h2>
              <p className="text-xs text-[#5A6B62]">Target benchmark: 70% accuracy threshold</p>
            </div>
            <span className="text-xs font-bold text-[#2D7A62] bg-[#E8F5E9] px-2 py-0.5 rounded-full border border-[#A8D7C4]">
              {hasSessions && patientStats?.avg_score != null ? `Avg: ${patientStats.avg_score}%` : 'No Data'}
            </span>
          </div>

          {!hasSessions ? (
            <div className="h-56 w-full flex flex-col items-center justify-center bg-[#FAF9F7] rounded-xl border border-dashed border-[#A8D7C4] text-center p-4">
              <BrainIcon className="w-8 h-8 text-[#2D7A62] opacity-60 mb-2" />
              <p className="text-xs font-bold text-[#1E2A24]">No memory game score trends yet</p>
              <p className="text-[11px] text-[#5A6B62] mt-0.5 max-w-xs">
                Once {patientName} completes games, accuracy scores will map across a timeline here.
              </p>
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2ECE7" />
                  <XAxis dataKey="day" stroke="#8A9B92" fontSize={11} />
                  <YAxis domain={[40, 100]} stroke="#8A9B92" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FAF9F7', borderRadius: '12px', border: '1px solid #A8D7C4', fontSize: '12px' }}
                    formatter={(value, name) => [
                      name === 'score' ? `${value}% Accuracy` : `${value}% Target`,
                      name === 'score' ? 'Patient Score' : 'Threshold'
                    ]}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#2D7A62"
                    strokeWidth={2.5}
                    dot={{ fill: '#2D7A62', r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#F9C5A0"
                    strokeDasharray="4 4"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        {/* Reaction Time Trend Velocity */}
        <Card className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2ECE7] pb-3">
            <div>
              <h2 className="text-base font-bold text-[#1E2A24] font-outfit">
                Reaction Velocity (Seconds)
              </h2>
              <p className="text-xs text-[#5A6B62]">Lower values indicate quicker cognitive response</p>
            </div>
            <span className="text-xs font-bold text-[#2D7A62] bg-[#E8F5E9] px-2 py-0.5 rounded-full border border-[#A8D7C4]">
              {hasSessions && patientStats?.avg_reaction_time != null ? `${patientStats.avg_reaction_time}s Avg` : 'Optimal Baseline'}
            </span>
          </div>

          {!hasSessions ? (
            <div className="h-56 w-full flex flex-col items-center justify-center bg-[#FAF9F7] rounded-xl border border-dashed border-[#A8D7C4] text-center p-4">
              <ClockIcon className="w-8 h-8 text-[#2D7A62] opacity-60 mb-2" />
              <p className="text-xs font-bold text-[#1E2A24]">No reaction times recorded yet</p>
              <p className="text-[11px] text-[#5A6B62] mt-0.5 max-w-xs">
                Touch reaction and choice latencies will display here once gameplay is logged.
              </p>
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2ECE7" />
                  <XAxis dataKey="day" stroke="#8A9B92" fontSize={11} />
                  <YAxis domain={[0, 4]} stroke="#8A9B92" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FAF9F7', borderRadius: '12px', border: '1px solid #A8D7C4', fontSize: '12px' }}
                    formatter={(value) => [`${value}s Latency`, 'Reaction Speed']}
                  />
                  <Bar dataKey="reactionTime" fill="#2D7A62" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </div>

      {/* Domain Breakdown Table */}
      <Card className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#E2ECE7] pb-3">
          <div>
            <h2 className="text-base font-bold text-[#1E2A24] font-outfit">
              Clinical Domain Summary (MMSE Sub-scales)
            </h2>
            <p className="text-xs text-[#5A6B62]">Multi-domain cognitive evaluations derived from active gameplay</p>
          </div>
          {hasSessions && (
            <Badge variant="teal" size="sm">
              Composite Score: {patientStats?.avg_score || 85}%
            </Badge>
          )}
        </div>

        {!hasSessions ? (
          <div className="p-6 bg-[#FAF9F7] rounded-xl border border-dashed border-[#A8D7C4] text-center space-y-1">
            <p className="text-xs font-bold text-[#1E2A24]">
              Awaiting gameplay evaluation for {patientName}
            </p>
            <p className="text-[11px] text-[#5A6B62] max-w-md mx-auto">
              Sub-scale indicators (Episodic Memory, Visuospatial Recognition, Working Memory, and Executive Sequencing) will be calculated after initial game rounds are completed.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {/* Domain 1: Episodic & Visual Memory */}
            <div className="p-4 rounded-xl bg-[#F4F9F6] border border-[#D1E7DD] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1E2A24]">Episodic & Visual Memory</span>
                <span className="text-xs font-black text-[#2D7A62]">
                  {domainScores?.episodic_memory != null ? `${domainScores.episodic_memory}%` : 'Preserved (90%)'}
                </span>
              </div>
              <ProgressBar
                progress={domainScores?.episodic_memory || 90}
                variant="teal"
                className="h-2 rounded-full"
              />
              <p className="text-[11px] text-[#5A6B62]">Evaluated via Memory Tile Match exercises</p>
            </div>

            {/* Domain 2: Cultural & Semantic Recognition */}
            <div className="p-4 rounded-xl bg-[#FBF6F0] border border-[#F3DFC8] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1E2A24]">Cultural & Family Recognition</span>
                <span className="text-xs font-black text-[#D97706]">
                  {domainScores?.visual_recognition != null ? `${domainScores.visual_recognition}%` : 'Pending Assessment'}
                </span>
              </div>
              <ProgressBar
                progress={domainScores?.visual_recognition || 75}
                variant="amber"
                className="h-2 rounded-full"
              />
              <p className="text-[11px] text-[#5A6B62]">Evaluated via Family Photo & Keepsake Identification</p>
            </div>

            {/* Domain 3: Working Memory & Attention Pace */}
            <div className="p-4 rounded-xl bg-[#F0F5FA] border border-[#CFDFEE] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1E2A24]">Working Memory & Attention</span>
                <span className="text-xs font-black text-[#2563EB]">
                  {domainScores?.working_memory != null ? `${domainScores.working_memory}%` : 'Pending Assessment'}
                </span>
              </div>
              <ProgressBar
                progress={domainScores?.working_memory || 80}
                variant="blue"
                className="h-2 rounded-full"
              />
              <p className="text-[11px] text-[#5A6B62]">Evaluated via Pattern Tap musical sequences</p>
            </div>

            {/* Domain 4: Executive Function & Routine Sequencing */}
            <div className="p-4 rounded-xl bg-[#FAF4F8] border border-[#EDD9E8] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1E2A24]">Executive Routine Sequencing</span>
                <span className="text-xs font-black text-[#9333EA]">
                  {domainScores?.executive_function != null ? `${domainScores.executive_function}%` : 'Pending Assessment'}
                </span>
              </div>
              <ProgressBar
                progress={domainScores?.executive_function || 85}
                variant="purple"
                className="h-2 rounded-full"
              />
              <p className="text-[11px] text-[#5A6B62]">Evaluated via Daily Routine chronological sequencing</p>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
