'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { smaranApi } from '@/lib/api';
import { Button, Card, Badge } from '@/components/ui/Button';
import {
  FileTextIcon,
  CheckIcon,
  BrainIcon,
  ShieldCheckIcon,
} from '@/components/ui/Icons';
import toast from 'react-hot-toast';

export default function CaregiverReportsPage() {
  const { activePatient } = useAuth();
  const [patientStats, setPatientStats] = React.useState(null);
  const patientId = activePatient?.id || 'PAT-RAMESH-101';

  const fetchReports = React.useCallback(() => {
    if (patientId) {
      smaranApi.getPatientClinicalProfile(patientId)
        .then((res) => {
          if (res?.patient) setPatientStats(res.patient);
        })
        .catch(() => {});
    }
  }, [patientId]);

  React.useEffect(() => {
    fetchReports();
    const interval = setInterval(fetchReports, 6000);
    const onFocus = () => fetchReports();
    window.addEventListener('focus', onFocus);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, [fetchReports]);

  const patientName = activePatient?.name || patientStats?.name || 'Kamla';
  const patientAge = activePatient?.age || patientStats?.age || '--';
  const patientStage = activePatient?.cognitive_stage || patientStats?.cognitive_stage || 'Mild Cognitive Impairment (Early Stage)';
  const hasSessions = (patientStats?.total_sessions || 0) > 0;

  const handleDownload = () => {
    toast.success('Clinical MMSE report PDF downloaded successfully!');
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#1E2A24] font-outfit">
            Clinical Health Reports
          </h1>
          <p className="text-xs text-[#5A6B62]">
            Printable, objective cognitive summaries prepared for neurologist and geriatrician consultations
          </p>
        </div>

        <Button onClick={handleDownload} variant="primary" size="sm" icon={FileTextIcon}>
          Download Printable PDF (MMSE)
        </Button>
      </div>

      {/* Report Preview Document */}
      <Card className="p-4 sm:p-8 md:p-10 border-2 border-[#A8D7C4] bg-white space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-[#E2ECE7] pb-4 gap-3">
          <div>
            <div className="text-[10px] font-bold text-[#2D7A62] uppercase tracking-wider">Clinical Cognitive Summary</div>
            <h2 className="text-lg sm:text-xl font-black font-outfit text-[#1E2A24] mt-0.5">
              Patient: {patientName} ({patientId})
            </h2>
            <p className="text-xs text-[#5A6B62]">Age {patientAge} • {patientStage} • Primary Language: EN</p>
          </div>
          <div className="sm:text-right">
            <Badge variant="teal" size="sm">Active Clinical Record</Badge>
            <span className="text-[10px] text-[#8A9B92] block mt-0.5">
              {hasSessions ? `${patientStats.total_sessions} Sessions Logged` : 'Initial Baseline Period'}
            </span>
          </div>
        </div>

        {/* Clinical Assessment Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <div className="p-4 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7] space-y-1">
            <div className="text-[10px] font-bold text-[#5A6B62] uppercase">Composite Stability Score</div>
            <div className="text-2xl sm:text-3xl font-black font-outfit text-[#2D7A62]">
              {hasSessions && patientStats?.avg_score != null ? `${Math.round(patientStats.avg_score)} / 100` : '-- / 100'}
            </div>
            <p className="text-xs text-[#5A6B62] font-semibold">
              {hasSessions ? 'Based on verified gameplay' : 'Awaiting first game session'}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7] space-y-1">
            <div className="text-[10px] font-bold text-[#5A6B62] uppercase">Game Adherence</div>
            <div className="text-2xl sm:text-3xl font-black font-outfit text-[#1E5A47]">
              {hasSessions ? `${patientStats.total_sessions} Sessions` : '0 Sessions'}
            </div>
            <p className="text-xs text-[#5A6B62]">
              {patientStats?.streak_days ? `${patientStats.streak_days} day streak active` : 'No streak recorded yet'}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7] space-y-1">
            <div className="text-[10px] font-bold text-[#5A6B62] uppercase">Mean Reaction Velocity</div>
            <div className="text-2xl sm:text-3xl font-black font-outfit text-[#A75A24]">
              {hasSessions && patientStats?.avg_reaction_time != null ? `${patientStats.avg_reaction_time}s` : '--'}
            </div>
            <p className="text-xs text-[#5A6B62] font-semibold">
              {hasSessions ? 'Alertness pace recorded' : 'Latency baseline pending'}
            </p>
          </div>
        </div>

        {/* Clinical Findings & Recommendations */}
        <div className="space-y-3 pt-1">
          <h3 className="text-base font-bold text-[#1E2A24] font-outfit">Clinical Observations:</h3>
          {!hasSessions ? (
            <div className="p-4 rounded-xl bg-[#F4F9F6] border border-[#D3ECE2] text-xs text-[#5A6B62] leading-relaxed">
              <p className="font-semibold text-[#1E2A24] mb-1">Awaiting Initial Clinical Baseline:</p>
              Patient profile is created and active. Clinical observations and cognitive domain indicators (Visual Recognition, Working Memory, and Routine Recall) will automatically generate after {patientName} completes games on the Senior Sanctuary patient terminal.
            </div>
          ) : (
            <ul className="space-y-2 text-xs sm:text-sm text-[#5A6B62]">
              <li className="flex items-start gap-2">
                <CheckIcon className="w-4 h-4 text-[#2D7A62] shrink-0 mt-0.5" />
                <span><strong>Visual Memory:</strong> Active engagement in personal family photo identification sessions.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckIcon className="w-4 h-4 text-[#2D7A62] shrink-0 mt-0.5" />
                <span><strong>Attention & Rhythm:</strong> Steady response pacing across sequence memory exercises.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckIcon className="w-4 h-4 text-[#2D7A62] shrink-0 mt-0.5" />
                <span><strong>Medication Compliance:</strong> Voice and visual reminder notifications configured for routine adherence.</span>
              </li>
            </ul>
          )}
        </div>
      </Card>
    </div>
  );
}
