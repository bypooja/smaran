'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Card, Badge, ProgressBar } from '@/components/ui/Button';
import { StatCard } from '@/components/ui/StatCard';
import {
  BrainIcon,
  HeartIcon,
  ClockIcon,
  AlertTriangleIcon,
} from '@/components/ui/Icons';
import { mockData } from '@/lib/api';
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

export default function CaregiverAnalyticsPage() {
  const { activePatient } = useAuth();
  const patientName = activePatient?.name || 'Ramachandra Rao';

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#1E2A24] font-outfit">
            Cognitive & Trend Analytics
          </h1>
          <p className="text-xs text-[#5A6B62]">
            Longitudinal monitoring of reaction velocity, memory retention, and cognitive trajectories
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="teal" size="sm">28-Day Window</Badge>
          <Badge variant="peach" size="sm">Patient: {patientName}</Badge>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          title="Overall Stability"
          value="82.4%"
          trend="+3.2% vs Last Mo"
          trendDirection="up"
          subtitle="MCI Stable"
          icon={BrainIcon}
          variant="teal"
        />
        <StatCard
          title="Mean Reaction Time"
          value="1.95s"
          trend="0.3s Faster"
          trendDirection="up"
          subtitle="Alert Velocity"
          icon={ClockIcon}
          variant="sage"
        />
        <StatCard
          title="Recall Accuracy"
          value="88.0%"
          trend="Optimal"
          trendDirection="up"
          subtitle="Family Album"
          icon={HeartIcon}
          variant="peach"
        />
        <StatCard
          title="Fatigue Anomaly"
          value="1 Notice"
          trend="Resolved"
          trendDirection="up"
          subtitle="11 AM Session"
          icon={AlertTriangleIcon}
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
            <span className="text-xs font-bold text-[#2E7D32] bg-[#E8F5E9] px-2 py-0.5 rounded-full">
              Avg: 77.4%
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockData.weeklyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2ECE7" />
                <XAxis dataKey="day" stroke="#8A9B92" fontSize={11} />
                <YAxis domain={[50, 100]} stroke="#8A9B92" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FAF9F7', borderRadius: '12px', border: '1px solid #A8D7C4', fontSize: '12px' }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#2D7A62"
                  strokeWidth={2.5}
                  dot={{ fill: '#2D7A62', r: 4 }}
                  activeDot={{ r: 6 }}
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
            <span className="text-xs font-bold text-[#A75A24] bg-[#FFF6EF] px-2 py-0.5 rounded-full">
              Steady Pace
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData.weeklyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2ECE7" />
                <XAxis dataKey="day" stroke="#8A9B92" fontSize={11} />
                <YAxis domain={[0, 4]} stroke="#8A9B92" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FAF9F7', borderRadius: '12px', border: '1px solid #A8D7C4', fontSize: '12px' }}
                />
                <Bar dataKey="reactionTime" fill="#8FC4A5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Domain Breakdown Table */}
      <Card className="p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-bold text-[#1E2A24] font-outfit border-b border-[#E2ECE7] pb-3">
          Clinical Domain Summary (MMSE Sub-scales)
        </h2>

        <div className="space-y-3">
          {(mockData?.cognitiveDomains || mockData?.cognitiveScores || []).map((domain) => (
            <div key={domain.name} className="grid grid-cols-1 md:grid-cols-4 items-center gap-3 p-3.5 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7]">
              <div className="md:col-span-1 font-bold text-xs text-[#1E2A24]">
                {domain.name}
              </div>
              <div className="md:col-span-2">
                <ProgressBar
                  progress={domain.score}
                  color={domain.score >= 80 ? 'teal' : domain.score >= 70 ? 'sage' : 'peach'}
                  height="h-2"
                />
              </div>
              <div className="md:col-span-1 flex items-center justify-between md:justify-end gap-2.5">
                <span className="text-[10px] font-bold text-[#2E7D32] bg-[#E8F5E9] px-2 py-0.5 rounded-full">
                  {domain.trend}
                </span>
                <span className="text-xs font-black text-[#1E5A47]">{domain.score}%</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}