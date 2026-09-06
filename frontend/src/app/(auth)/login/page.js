'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Button, Card } from '@/components/ui/Button';
import { ArrowLeftIcon } from '@/components/ui/Icons';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const { loginCaregiver, loginPatient } = useAuth();
  const [role, setRole] = useState('patient'); // 'patient' or 'caregiver'
  const [identifier, setIdentifier] = useState(''); // Patient ID or CG Email
  const [secret, setSecret] = useState(''); // Patient PIN or CG Password
  const [loading, setLoading] = useState(false);
  const [showPin, setShowPin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setIdentifier('');
    setSecret('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identifier.trim() || !secret.trim()) {
      toast.error(role === 'caregiver' ? 'Please enter email and password.' : 'Please enter Patient ID and 4-digit PIN.');
      return;
    }

    setLoading(true);

    if (role === 'caregiver') {
      const res = await loginCaregiver(identifier.trim(), secret);
      setLoading(false);
      if (res.success) {
        toast.success(`Welcome back, ${res.data.caregiver?.name || 'Caregiver'}!`);
        router.push('/caregiver');
      } else {
        toast.error(res.error || 'Invalid caregiver credentials');
      }
    } else {
      const res = await loginPatient(identifier.trim().toUpperCase(), secret);
      setLoading(false);
      if (res.success) {
        toast.success(`Namaste ${res.data.patient?.name || 'ji'}! Welcome to your sanctuary.`);
        router.push('/patient');
      } else {
        toast.error(res.error || 'Invalid Patient ID or PIN');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF9F7] px-4 py-10 sm:py-16">
      <div className="w-full max-w-md space-y-4">
        {/* Back to Home Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#E2ECE7] text-xs font-bold text-[#5A6B62] hover:text-[#2D7A62] hover:border-[#A8D7C4] transition-all shadow-2xs"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          <span>Back</span>
        </Link>

        <Card className="w-full p-6 sm:p-9 border-2 border-[#E2ECE7] shadow-xl space-y-5">
          <div className="text-center space-y-2">
            <Link href="/" className="inline-flex items-center gap-3 justify-center mb-1">
              <div className="w-12 h-12 rounded-2xl bg-white p-1 border-2 border-[#2D7A62] shadow-2xs flex items-center justify-center">
                <Image src="/logo.png" alt="SMARAN" width={44} height={44} className="object-contain" priority />
              </div>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
              Sign In to SMARAN
            </h1>
            <p className="text-xs sm:text-sm text-[#5A6B62]">
              Cognitive memory sanctuary & clinical caregiver portal
            </p>
          </div>

          {/* Role Toggle Selector */}
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#EBF5F1] rounded-2xl border border-[#A8D7C4]">
            <button
              type="button"
              onClick={() => handleRoleChange('patient')}
              className={`py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                role === 'patient'
                  ? 'bg-[#2D7A62] text-white shadow-xs'
                  : 'text-[#1E5A47] hover:bg-white/60'
              }`}
            >
              Senior Patient
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('caregiver')}
              className={`py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                role === 'caregiver'
                  ? 'bg-[#2D7A62] text-white shadow-xs'
                  : 'text-[#1E5A47] hover:bg-white/60'
              }`}
            >
              Family Caregiver
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                {role === 'caregiver' ? 'Caregiver Email Address' : 'Assigned Patient ID'}
              </label>
              <input
                type={role === 'caregiver' ? 'email' : 'text'}
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium ${
                  role === 'patient' ? 'font-mono font-bold uppercase' : ''
                }`}
                placeholder={role === 'caregiver' ? 'e.g. caregiver@example.com' : 'e.g. PAT-RAMESH-101'}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                {role === 'caregiver' ? 'Account Password' : '4-Digit Senior PIN'}
              </label>
              <div className="relative">
                <input
                  type={showPin ? 'text' : 'password'}
                  required
                  value={secret}
                  onChange={(e) => setSecret(e.target.value)}
                  className={`w-full px-3.5 py-2.5 pr-10 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium ${
                    role === 'patient' ? 'tracking-widest font-mono text-base font-bold' : ''
                  }`}
                  placeholder={role === 'caregiver' ? 'Enter your password' : 'Enter 4-digit PIN'}
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A6B62] hover:text-[#1E2A24] cursor-pointer"
                  tabIndex={-1}
                >
                  {showPin ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" /></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  )}
                </button>
              </div>
            </div>

            <Button type="submit" size="md" fullWidth variant="primary" disabled={loading}>
              {loading ? 'Authenticating...' : `Sign In as ${role === 'caregiver' ? 'Caregiver' : 'Patient'}`}
            </Button>
          </form>

          <div className="pt-3 border-t border-[#E2ECE7] text-center text-xs text-[#5A6B62]">
            <div>
              New to SMARAN?{' '}
              <Link href="/register" className="font-bold text-[#2D7A62] hover:underline">
                Create a New Account
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
