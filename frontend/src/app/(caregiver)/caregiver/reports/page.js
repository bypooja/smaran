'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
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
  const patientName = activePatient?.name || 'Ramachandra Rao';
  const patientId = activePatient?.id || 'PAT-101';
  const patientAge = activePatient?.age || 76;
  const patientStage = activePatient?.cognitive_stage || 'Mild Cognitive Impairment (Early Stage)';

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
            <p className="text-xs text-[#5A6B62]">Age {patientAge} • {patientStage} • Primary Language: EN/KN</p>
          </div>
          <div className="sm:text-right">
            <Badge variant="teal" size="sm">Generated: September 2026</Badge>
            <span className="text-[10px] text-[#8A9B92] block mt-0.5">Report Period: 28 Days</span>
          </div>
        </div>

        {/* Clinical Assessment Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <div className="p-4 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7] space-y-1">
            <div className="text-[10px] font-bold text-[#5A6B62] uppercase">Composite Stability Score</div>
            <div className="text-2xl sm:text-3xl font-black font-outfit text-[#2D7A62]">78 / 100</div>
            <p className="text-xs text-[#2E7D32] font-semibold">+4% vs baseline (Stable)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7] space-y-1">
            <div className="text-[10px] font-bold text-[#5A6B62] uppercase">Game Adherence Rate</div>
            <div className="text-2xl sm:text-3xl font-black font-outfit text-[#1E5A47]">92.8%</div>
            <p className="text-xs text-[#5A6B62]">26 out of 28 days active</p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F7] border border-[#E2ECE7] space-y-1">
            <div className="text-[10px] font-bold text-[#5A6B62] uppercase">Mean Reaction Velocity</div>
            <div className="text-2xl sm:text-3xl font-black font-outfit text-[#A75A24]">1.95s</div>
            <p className="text-xs text-[#2E7D32] font-semibold">Consistent alertness pacing</p>
          </div>
        </div>

        {/* Clinical Findings & Recommendations */}
        <div className="space-y-3 pt-1">
          <h3 className="text-base font-bold text-[#1E2A24] font-outfit">Clinical Observations:</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-[#5A6B62]">
            <li className="flex items-start gap-2">
              <CheckIcon className="w-4 h-4 text-[#2D7A62] shrink-0 mt-0.5" />
              <span><strong>Visual Memory:</strong> Strong episodic memory response during personal family photo match sessions (88% accuracy).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckIcon className="w-4 h-4 text-[#2D7A62] shrink-0 mt-0.5" />
              <span><strong>Attention & Rhythm:</strong> Consistent performance on 3-note sequences; slight fatigue detected on longer 5-note sequences in the evening.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckIcon className="w-4 h-4 text-[#2D7A62] shrink-0 mt-0.5" />
              <span><strong>Medication Compliance:</strong> 100% adherence to morning blood pressure medication with spoken audio reminder cues.</span>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  );
}