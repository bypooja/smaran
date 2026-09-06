'use client';

import React, { useState } from 'react';
import { Button, Card, Badge } from '@/components/ui/Button';
import {
  SettingsIcon,
  ShieldCheckIcon,
  CheckIcon,
  UserIcon,
} from '@/components/ui/Icons';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

export default function CaregiverSettingsPage() {
  const { user } = useAuth();
  const [phone, setPhone] = useState(user?.caregiverPhone || '+91 98450 12345');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    toast.success('Caregiver portal settings saved!');
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
          Caregiver Portal Settings
        </h1>
        <p className="text-sm text-[#5A6B62]">
          Emergency contact numbers, security keys, and instant notification preferences
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card className="p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold font-outfit text-[#1E2A24]">
            Emergency Caregiver Contact
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#1E2A24] mb-1">Primary Caregiver</label>
              <input
                type="text"
                disabled
                value={user?.name || 'Pooja Rao'}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E2ECE7] bg-[#FAF9F7] font-semibold text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1E2A24] mb-1">Emergency Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E2ECE7] focus:border-[#2D7A62] font-semibold text-sm"
              />
            </div>
          </div>
        </Card>

        <Card className="p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold font-outfit text-[#1E2A24]">
            Real-Time Alert Notifications
          </h2>

          <div className="space-y-3">
            <label className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E2ECE7] cursor-pointer">
              <input
                type="checkbox"
                checked={smsAlerts}
                onChange={(e) => setSmsAlerts(e.target.checked)}
                className="w-5 h-5 text-[#2D7A62] rounded"
              />
              <div>
                <span className="text-sm font-bold text-[#1E2A24] block">SMS Emergency Alerts</span>
                <span className="text-xs text-[#5A6B62]">Receive instant SMS if a medication is missed for 2+ hours</span>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E2ECE7] cursor-pointer">
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-5 h-5 text-[#2D7A62] rounded"
              />
              <div>
                <span className="text-sm font-bold text-[#1E2A24] block">Weekly Cognitive Trajectory Email</span>
                <span className="text-xs text-[#5A6B62]">Receive weekly MMSE progress report digest</span>
              </div>
            </label>
          </div>
        </Card>

        <div className="pt-2">
          <Button type="submit" variant="primary" icon={CheckIcon}>
            Save All Settings
          </Button>
        </div>
      </form>
    </div>
  );
}