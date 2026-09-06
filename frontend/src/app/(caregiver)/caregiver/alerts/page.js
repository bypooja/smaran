'use client';

import React, { useState } from 'react';
import { Button, Card, Badge } from '@/components/ui/Button';
import {
  AlertTriangleIcon,
} from '@/components/ui/Icons';
import { mockData } from '@/lib/api';
import toast from 'react-hot-toast';

export default function CaregiverAlertsPage() {
  const [alerts, setAlerts] = useState(mockData.alerts);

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
    </div>
  );
}