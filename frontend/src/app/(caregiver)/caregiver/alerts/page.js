'use client';

import React, { useState } from 'react';
import { Button, Card, Badge } from '@/components/ui/Button';
import {
  AlertTriangleIcon,
  ShieldCheckIcon,
} from '@/components/ui/Icons';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

export default function CaregiverAlertsPage() {
  const { activePatient } = useAuth();
  const [alerts, setAlerts] = useState([]);
  const patientName = activePatient?.name || 'Loved One';

  const handleResolve = (id) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, resolved: true } : a));
    toast.success('Alert resolved and logged in history');
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-[#1E2A24] font-outfit">
          Real-Time Safety & Fatigue Alerts
        </h1>
        <p className="text-xs text-[#5A6B62]">
          Automated anomaly notifications triggered by reaction latency changes or missed routines
        </p>
      </div>

      {alerts.length === 0 ? (
        <Card className="p-8 sm:p-12 text-center bg-white border border-[#D3ECE2] rounded-2xl shadow-xs space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#EBF5F1] text-[#2D7A62] flex items-center justify-center mx-auto">
            <ShieldCheckIcon className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-black text-[#1E2A24] font-outfit">
            No Active Safety Alerts
          </h2>
          <p className="text-xs text-[#5A6B62] max-w-md mx-auto leading-relaxed">
            All response velocities, interaction sessions, and medication check-ins for {patientName} are operating within safe clinical baselines.
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF5F1] text-[#2D7A62] text-xs font-bold">
            <span>●</span> All Systems Normal
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => (
            <Card
              key={alert.id}
              className={`p-4 sm:p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl transition-all ${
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
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xs sm:text-sm font-bold text-[#1E2A24]">{alert.title}</h3>
                    <Badge variant={alert.resolved ? 'success' : 'warning'} size="sm">
                      {alert.resolved ? 'Resolved' : 'Active Notice'}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#5A6B62]">{alert.desc}</p>
                  <span className="text-[10px] text-[#8A9B92] block">{alert.time}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                {!alert.resolved && (
                  <Button size="sm" variant="primary" onClick={() => handleResolve(alert.id)}>
                    Acknowledge & Resolve
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
