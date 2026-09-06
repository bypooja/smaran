'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { smaranApi } from '@/lib/api';
import { Button, Card } from '@/components/ui/Button';
import {
  EyeIcon,
  EyeHiddenIcon,
  ShieldCheckIcon,
  UserIcon,
  HeartIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  ClockIcon,
} from '@/components/ui/Icons';
import toast from 'react-hot-toast';

export default function AdminDashboardPage() {
  const router = useRouter();

  // Authentication State
  const [adminUser, setAdminUser] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [showAdminPass, setShowAdminPass] = useState(false);

  // Active View Tab
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'patients', 'caregivers', 'admins', 'logs'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Data States
  const [loadingData, setLoadingData] = useState(false);
  const [stats, setStats] = useState({
    total_users: 0,
    total_caregivers: 0,
    total_patients: 0,
    total_self_patients: 0,
    total_caregiver_patients: 0,
    total_admins: 1,
    total_game_sessions: 0,
    total_reminders: 0,
  });
  const [patients, setPatients] = useState([]);
  const [caregivers, setCaregivers] = useState([]);
  const [adminsList, setAdminsList] = useState([]);
  const [gameLogs, setGameLogs] = useState([]);

  // Search & Filter
  const [patientSearch, setPatientSearch] = useState('');
  const [patientFilter, setPatientFilter] = useState('all');
  const [caregiverSearch, setCaregiverSearch] = useState('');

  // Add Admin Modal / Form State
  const [showAddAdminModal, setShowAddAdminModal] = useState(false);
  const [newAdminUsername, setNewAdminUsername] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminRole, setNewAdminRole] = useState('Clinical Admin');
  const [addingAdmin, setAddingAdmin] = useState(false);
  const [showNewAdminPass, setShowNewAdminPass] = useState(false);

  // Check saved session on mount
  useEffect(() => {
    const saved = localStorage.getItem('smaran_admin_user');
    if (saved) {
      try {
        setAdminUser(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem('smaran_admin_user');
      }
    }
  }, []);

  // Fetch Admin Data
  const fetchAllAdminData = async () => {
    setLoadingData(true);
    try {
      const [statsRes, patientsRes, caregiversRes, adminsRes, logsRes] = await Promise.all([
        smaranApi.getAdminStats().catch(() => ({ stats: {} })),
        smaranApi.getAdminPatients().catch(() => ({ patients: [] })),
        smaranApi.getAdminCaregivers().catch(() => ({ caregivers: [] })),
        smaranApi.getAdmins().catch(() => ({ admins: [] })),
        smaranApi.getAdminGameLogs().catch(() => ({ game_logs: [] })),
      ]);

      if (statsRes?.stats) setStats(statsRes.stats);
      if (patientsRes?.patients) setPatients(patientsRes.patients);
      if (caregiversRes?.caregivers) setCaregivers(caregiversRes.caregivers);
      if (adminsRes?.admins) setAdminsList(adminsRes.admins);
      if (logsRes?.game_logs) setGameLogs(logsRes.game_logs);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load admin telemetry data');
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (adminUser) {
      fetchAllAdminData();
    }
  }, [adminUser]);

  // Handle Admin Login
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      toast.error('Please enter admin username and password');
      return;
    }
    setLoginLoading(true);
    try {
      const res = await smaranApi.adminLogin(username.trim(), password.trim());
      if (res.status === 'success' && res.admin) {
        localStorage.setItem('smaran_admin_user', JSON.stringify(res.admin));
        localStorage.setItem('smaran_jwt_token', res.access_token);
        setAdminUser(res.admin);
        toast.success(`Welcome back, ${res.admin.name}!`);
      }
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.detail || 'Invalid admin credentials');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('smaran_admin_user');
    localStorage.removeItem('smaran_jwt_token');
    setAdminUser(null);
    toast.success('Logged out from Admin Command Center');
  };

  // Handle Add New Admin
  const handleAddAdminSubmit = async (e) => {
    e.preventDefault();
    if (!newAdminUsername.trim() || !newAdminPassword.trim() || !newAdminName.trim()) {
      toast.error('Please fill in all admin fields');
      return;
    }
    setAddingAdmin(true);
    try {
      const res = await smaranApi.addAdmin({
        username: newAdminUsername.trim(),
        password: newAdminPassword.trim(),
        name: newAdminName.trim(),
        role: newAdminRole,
      });
      if (res.status === 'success') {
        toast.success(res.message || 'Admin added successfully!');
        setShowAddAdminModal(false);
        setNewAdminUsername('');
        setNewAdminPassword('');
        setNewAdminName('');
        fetchAllAdminData();
      }
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.detail || 'Failed to add admin');
    } finally {
      setAddingAdmin(false);
    }
  };

  // Handle Delete Patient
  const handleDeletePatient = async (patientId, patientName) => {
    if (!confirm(`Are you sure you want to delete patient "${patientName}" (${patientId})?`)) return;
    try {
      await smaranApi.deletePatient(patientId);
      toast.success(`Patient ${patientId} removed`);
      fetchAllAdminData();
    } catch (err) {
      toast.error('Failed to delete patient');
    }
  };

  // Handle Delete Caregiver
  const handleDeleteCaregiver = async (caregiverId, caregiverName) => {
    if (!confirm(`Are you sure you want to delete caregiver "${caregiverName}" (${caregiverId})?`)) return;
    try {
      await smaranApi.deleteCaregiver(caregiverId);
      toast.success(`Caregiver ${caregiverId} removed`);
      fetchAllAdminData();
    } catch (err) {
      toast.error('Failed to delete caregiver');
    }
  };

  // Handle Delete Admin
  const handleDeleteAdmin = async (adminId, adminUsername) => {
    if (adminUsername === 'pooja') {
      toast.error('The primary Super Admin "pooja" cannot be deleted.');
      return;
    }
    if (!confirm(`Are you sure you want to revoke admin "${adminUsername}"?`)) return;
    try {
      await smaranApi.deleteAdmin(adminId);
      toast.success(`Admin ${adminUsername} revoked`);
      fetchAllAdminData();
    } catch (err) {
      toast.error(err?.response?.data?.detail || 'Failed to revoke admin');
    }
  };

  // Filtered lists
  const filteredPatients = patients.filter((p) => {
    const matchesSearch =
      p.name?.toLowerCase().includes(patientSearch.toLowerCase()) ||
      p.id?.toLowerCase().includes(patientSearch.toLowerCase()) ||
      p.primary_language?.toLowerCase().includes(patientSearch.toLowerCase());

    if (patientFilter === 'self') return matchesSearch && p.registration_type === 'Self Registered';
    if (patientFilter === 'caregiver') return matchesSearch && p.registration_type === 'Caregiver Linked';
    return matchesSearch;
  });

  const filteredCaregivers = caregivers.filter((c) => {
    return (
      c.name?.toLowerCase().includes(caregiverSearch.toLowerCase()) ||
      c.email?.toLowerCase().includes(caregiverSearch.toLowerCase()) ||
      c.phone?.toLowerCase().includes(caregiverSearch.toLowerCase())
    );
  });

  // ==========================================
  // VIEW 1: ADMIN LOGIN SCREEN
  // ==========================================
  if (!adminUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F7] px-4 py-10">
        <div className="w-full max-w-md space-y-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#E2ECE7] text-xs font-bold text-[#5A6B62] hover:text-[#2D7A62] hover:border-[#A8D7C4] transition-all shadow-2xs cursor-pointer"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <Link href="/login" className="text-xs font-bold text-[#2D7A62] hover:underline">
              User Login
            </Link>
          </div>

          <Card className="w-full p-6 sm:p-9 border-2 border-[#E2ECE7] shadow-xl space-y-5 bg-white">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-[#EBF5F1] border-2 border-[#2D7A62] p-1.5 shadow-2xs flex items-center justify-center mx-auto mb-2">
                <ShieldCheckIcon className="w-8 h-8 text-[#2D7A62]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
                SMARAN Admin Portal
              </h1>
              <p className="text-xs sm:text-sm text-[#5A6B62]">
                Platform analytics, user directories & clinical oversight
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                  Admin Username *
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium"
                  placeholder="e.g. pooja"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1.5">
                  Admin Password *
                </label>
                <div className="relative">
                  <input
                    type={showAdminPass ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl border-2 border-[#E2ECE7] focus:border-[#2D7A62] focus:outline-none text-xs sm:text-sm font-medium"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPass(!showAdminPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A6B62] hover:text-[#1E2A24] cursor-pointer p-1"
                    aria-label={showAdminPass ? "Hide password" : "Show password"}
                  >
                    {showAdminPass ? <EyeHiddenIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" size="md" fullWidth variant="primary" disabled={loginLoading}>
                {loginLoading ? 'Authenticating Admin...' : 'Sign In as Administrator'}
              </Button>
            </form>

            <div className="p-3 rounded-xl bg-[#EBF5F1] border border-[#A8D7C4] text-xs text-[#1E5A47] space-y-2">
              <div className="flex items-center justify-between font-bold">
                <span>Default Admin Credentials:</span>
                <button
                  type="button"
                  onClick={() => {
                    setUsername('pooja');
                    setPassword('1234');
                    toast.success('Admin credentials autofilled');
                  }}
                  className="px-2 py-0.5 rounded bg-white text-[#2D7A62] border border-[#A8D7C4] text-[11px] font-bold cursor-pointer hover:bg-emerald-50"
                >
                  Quick Autofill
                </button>
              </div>
              <div className="text-[11px] font-mono text-[#2D7A62]">
                Username: <strong>pooja</strong> | Password: <strong>1234</strong>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: ADMIN COMMAND CENTER (AUTHENTICATED)
  // ==========================================
  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#1E2A24] flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2ECE7] px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-3">
          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl border border-[#E2ECE7] text-[#5A6B62] hover:bg-sand-50 cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#2D7A62] p-1 shadow-2xs flex items-center justify-center">
              <Image src="/logo.png" alt="SMARAN" width={32} height={32} className="object-contain" priority />
            </div>
            <div>
              <div className="text-base font-extrabold font-outfit text-[#1E2A24] leading-tight flex items-center gap-1.5">
                SMARAN
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EBF5F1] text-[#2D7A62] border border-[#A8D7C4]">
                  Admin
                </span>
              </div>
              <div className="text-[11px] text-[#5A6B62] hidden sm:block">Command & Intelligence Center</div>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchAllAdminData}
            disabled={loadingData}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E2ECE7] bg-white text-xs font-bold text-[#5A6B62] hover:text-[#2D7A62] hover:border-[#A8D7C4] shadow-2xs cursor-pointer transition-all"
          >
            <span className={loadingData ? 'animate-spin' : ''}>🔄</span>
            <span>Refresh</span>
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#EBF5F1] border border-[#A8D7C4]">
            <ShieldCheckIcon className="w-4 h-4 text-[#2D7A62]" />
            <span className="text-xs font-bold text-[#1E5A47]">{adminUser.name}</span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition-all cursor-pointer"
          >
            Log Out
          </button>
        </div>
      </header>

      {/* Main App Layout (Sidebar + Content) */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Responsive Sidebar */}
        <aside
          className={`fixed md:sticky top-[61px] left-0 z-30 h-[calc(100vh-61px)] w-64 bg-white border-r border-[#E2ECE7] p-4 flex flex-col justify-between transition-transform duration-200 ease-in-out ${
            mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'
          }`}
        >
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#5A6B62] px-3 mb-2">
              Management Views
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveTab('overview');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-[#2D7A62] text-white shadow-xs'
                  : 'text-[#5A6B62] hover:bg-[#EBF5F1] hover:text-[#1E5A47]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span>📊</span>
                <span>Command Overview</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('patients');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'patients'
                  ? 'bg-[#2D7A62] text-white shadow-xs'
                  : 'text-[#5A6B62] hover:bg-[#EBF5F1] hover:text-[#1E5A47]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <UserIcon className="w-4 h-4" />
                <span>Patients Directory</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${activeTab === 'patients' ? 'bg-white/20 text-white' : 'bg-[#EBF5F1] text-[#2D7A62]'}`}>
                {stats.total_patients}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('caregivers');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'caregivers'
                  ? 'bg-[#2D7A62] text-white shadow-xs'
                  : 'text-[#5A6B62] hover:bg-[#EBF5F1] hover:text-[#1E5A47]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <HeartIcon className="w-4 h-4" />
                <span>Caregivers Directory</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${activeTab === 'caregivers' ? 'bg-white/20 text-white' : 'bg-[#EBF5F1] text-[#2D7A62]'}`}>
                {stats.total_caregivers}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('admins');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'admins'
                  ? 'bg-[#2D7A62] text-white shadow-xs'
                  : 'text-[#5A6B62] hover:bg-[#EBF5F1] hover:text-[#1E5A47]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheckIcon className="w-4 h-4" />
                <span>Admin Management</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${activeTab === 'admins' ? 'bg-white/20 text-white' : 'bg-[#EBF5F1] text-[#2D7A62]'}`}>
                {adminsList.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('logs');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'logs'
                  ? 'bg-[#2D7A62] text-white shadow-xs'
                  : 'text-[#5A6B62] hover:bg-[#EBF5F1] hover:text-[#1E5A47]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span>🎮</span>
                <span>Cognitive Logs</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${activeTab === 'logs' ? 'bg-white/20 text-white' : 'bg-[#EBF5F1] text-[#2D7A62]'}`}>
                {gameLogs.length}
              </span>
            </button>
          </div>

          <div className="p-3 rounded-2xl bg-[#FAF9F7] border border-[#E2ECE7] text-[11px] text-[#5A6B62] space-y-1">
            <div className="font-bold text-[#1E2A24]">System Status: Online</div>
            <div>Database: SQLite WAL</div>
            <div>Auth: JWT HS256</div>
          </div>
        </aside>

        {/* Backdrop overlay for mobile drawer */}
        {mobileMenuOpen && (
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-20 bg-black/40 md:hidden backdrop-blur-2xs"
          />
        )}

        {/* Content View Area */}
        <main className="flex-1 p-4 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* ==================== TAB: OVERVIEW ==================== */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold font-outfit text-[#1E2A24]">
                  Platform Telemetry & Metrics
                </h2>
                <p className="text-xs sm:text-sm text-[#5A6B62]">
                  Live overview of registered seniors, caregivers, and cognitive sessions.
                </p>
              </div>

              {/* 6 Metric KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                <Card className="p-4 bg-white border-2 border-[#E2ECE7] shadow-xs space-y-1">
                  <div className="text-[11px] font-bold uppercase text-[#5A6B62]">Total Users</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#2D7A62] font-outfit">
                    {stats.total_users}
                  </div>
                  <div className="text-[10px] text-[#5A6B62]">Caregivers + Seniors</div>
                </Card>

                <Card className="p-4 bg-white border-2 border-[#E2ECE7] shadow-xs space-y-1">
                  <div className="text-[11px] font-bold uppercase text-[#5A6B62]">Senior Patients</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
                    {stats.total_patients}
                  </div>
                  <div className="text-[10px] text-[#2D7A62] font-bold">Total Patient Profiles</div>
                </Card>

                <Card className="p-4 bg-white border-2 border-[#E2ECE7] shadow-xs space-y-1">
                  <div className="text-[11px] font-bold uppercase text-[#5A6B62]">Self Patients</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#2D7A62] font-outfit">
                    {stats.total_self_patients}
                  </div>
                  <div className="text-[10px] text-[#5A6B62]">Direct Self-Registration</div>
                </Card>

                <Card className="p-4 bg-white border-2 border-[#E2ECE7] shadow-xs space-y-1">
                  <div className="text-[11px] font-bold uppercase text-[#5A6B62]">Caregiver Linked</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#A75A24] font-outfit">
                    {stats.total_caregiver_patients}
                  </div>
                  <div className="text-[10px] text-[#5A6B62]">Family Linked Profiles</div>
                </Card>

                <Card className="p-4 bg-white border-2 border-[#E2ECE7] shadow-xs space-y-1">
                  <div className="text-[11px] font-bold uppercase text-[#5A6B62]">Caregivers</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#1E2A24] font-outfit">
                    {stats.total_caregivers}
                  </div>
                  <div className="text-[10px] text-[#5A6B62]">Family Portals</div>
                </Card>

                <Card className="p-4 bg-white border-2 border-[#E2ECE7] shadow-xs space-y-1">
                  <div className="text-[11px] font-bold uppercase text-[#5A6B62]">Admins</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#2D7A62] font-outfit">
                    {adminsList.length}
                  </div>
                  <div className="text-[10px] text-[#5A6B62]">Active Moderators</div>
                </Card>
              </div>

              {/* Quick Actions & Recent Snapshot */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="p-5 bg-white border-2 border-[#E2ECE7] shadow-xs lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold font-outfit text-[#1E2A24]">
                      Recent Patient Registrations
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('patients')}
                      className="text-xs font-bold text-[#2D7A62] hover:underline cursor-pointer"
                    >
                      View All ({patients.length}) &rarr;
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#E2ECE7] text-[#5A6B62] font-bold">
                          <th className="pb-2">Patient ID</th>
                          <th className="pb-2">Name</th>
                          <th className="pb-2">Type</th>
                          <th className="pb-2">Language</th>
                          <th className="pb-2">Diopter</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2ECE7]/60">
                        {patients.slice(0, 5).map((p) => (
                          <tr key={p.id} className="hover:bg-sand-50/50">
                            <td className="py-2.5 font-mono font-bold text-[#2D7A62]">{p.id}</td>
                            <td className="py-2.5 font-bold text-[#1E2A24]">{p.name} ({p.age}y)</td>
                            <td className="py-2.5">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.registration_type === 'Self Registered' ? 'bg-[#EBF5F1] text-[#2D7A62]' : 'bg-amber-50 text-amber-800'}`}>
                                {p.registration_type}
                              </span>
                            </td>
                            <td className="py-2.5 font-medium uppercase">{p.primary_language}</td>
                            <td className="py-2.5 font-medium">{p.diopter}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>

                <Card className="p-5 bg-white border-2 border-[#E2ECE7] shadow-xs space-y-4">
                  <h3 className="text-base font-extrabold font-outfit text-[#1E2A24]">
                    Quick Admin Actions
                  </h3>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('admins');
                        setShowAddAdminModal(true);
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-[#2D7A62] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#24614E] transition-all cursor-pointer shadow-2xs"
                    >
                      <span>➕</span>
                      <span>Add New Administrator</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('caregivers')}
                      className="w-full py-2.5 px-3 rounded-xl bg-white border-2 border-[#E2ECE7] text-[#1E2A24] text-xs font-bold flex items-center justify-center gap-2 hover:border-[#A8D7C4] transition-all cursor-pointer"
                    >
                      <HeartIcon className="w-4 h-4 text-[#2D7A62]" />
                      <span>Review Family Caregivers</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('logs')}
                      className="w-full py-2.5 px-3 rounded-xl bg-[#EBF5F1] text-[#1E5A47] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#DDF0E8] transition-all cursor-pointer"
                    >
                      <span>🎮</span>
                      <span>Inspect Cognitive Game Logs</span>
                    </button>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* ==================== TAB: PATIENTS DIRECTORY ==================== */}
          {activeTab === 'patients' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold font-outfit text-[#1E2A24]">
                    Patients Master Directory
                  </h2>
                  <p className="text-xs text-[#5A6B62]">
                    Total {patients.length} senior patient profiles in SMARAN database.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={patientFilter}
                    onChange={(e) => setPatientFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl border-2 border-[#E2ECE7] bg-white text-xs font-bold text-[#1E2A24] focus:border-[#2D7A62] focus:outline-none"
                  >
                    <option value="all">All Patients ({patients.length})</option>
                    <option value="self">Self-Registered Only</option>
                    <option value="caregiver">Caregiver-Linked Only</option>
                  </select>
                  <input
                    type="text"
                    value={patientSearch}
                    onChange={(e) => setPatientSearch(e.target.value)}
                    placeholder="Search by name, ID..."
                    className="px-3 py-2 rounded-xl border-2 border-[#E2ECE7] bg-white text-xs font-medium focus:border-[#2D7A62] focus:outline-none"
                  />
                </div>
              </div>

              <Card className="p-0 bg-white border-2 border-[#E2ECE7] shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF9F7] border-b border-[#E2ECE7]">
                      <tr className="text-[#5A6B62] font-bold">
                        <th className="p-3.5">Patient ID</th>
                        <th className="p-3.5">Name & Age</th>
                        <th className="p-3.5">Type</th>
                        <th className="p-3.5">Language</th>
                        <th className="p-3.5">Diopter</th>
                        <th className="p-3.5">Cognitive Stage</th>
                        <th className="p-3.5">Linked Caregiver</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2ECE7]/60">
                      {filteredPatients.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="p-8 text-center text-[#5A6B62]">
                            No patients found matching your query.
                          </td>
                        </tr>
                      ) : (
                        filteredPatients.map((p) => (
                          <tr key={p.id} className="hover:bg-sand-50/50">
                            <td className="p-3.5 font-mono font-bold text-[#2D7A62]">{p.id}</td>
                            <td className="p-3.5 font-bold text-[#1E2A24]">{p.name} ({p.age}y)</td>
                            <td className="p-3.5">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.registration_type === 'Self Registered' ? 'bg-[#EBF5F1] text-[#2D7A62]' : 'bg-amber-50 text-amber-800'}`}>
                                {p.registration_type}
                              </span>
                            </td>
                            <td className="p-3.5 uppercase font-medium">{p.primary_language}</td>
                            <td className="p-3.5 font-medium">{p.diopter}</td>
                            <td className="p-3.5 text-[#5A6B62] max-w-[180px] truncate">{p.cognitive_stage}</td>
                            <td className="p-3.5">
                              {p.caregiver ? (
                                <div>
                                  <div className="font-bold text-[#1E2A24]">{p.caregiver.name} ({p.caregiver.relationship})</div>
                                  <div className="text-[11px] text-[#5A6B62]">{p.caregiver.phone || p.caregiver.email}</div>
                                </div>
                              ) : (
                                <span className="text-[#8C9E95] italic">None (Self)</span>
                              )}
                            </td>
                            <td className="p-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => handleDeletePatient(p.id, p.name)}
                                className="px-2 py-1 rounded-lg text-[11px] font-bold text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {/* ==================== TAB: CAREGIVERS DIRECTORY ==================== */}
          {activeTab === 'caregivers' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold font-outfit text-[#1E2A24]">
                    Caregivers Directory
                  </h2>
                  <p className="text-xs text-[#5A6B62]">
                    Total {caregivers.length} family caregivers registered.
                  </p>
                </div>

                <input
                  type="text"
                  value={caregiverSearch}
                  onChange={(e) => setCaregiverSearch(e.target.value)}
                  placeholder="Search caregiver by name, email..."
                  className="px-3.5 py-2 rounded-xl border-2 border-[#E2ECE7] bg-white text-xs font-medium focus:border-[#2D7A62] focus:outline-none"
                />
              </div>

              <Card className="p-0 bg-white border-2 border-[#E2ECE7] shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF9F7] border-b border-[#E2ECE7]">
                      <tr className="text-[#5A6B62] font-bold">
                        <th className="p-3.5">Caregiver ID</th>
                        <th className="p-3.5">Name</th>
                        <th className="p-3.5">Email</th>
                        <th className="p-3.5">Phone</th>
                        <th className="p-3.5">Relationship</th>
                        <th className="p-3.5">Linked Seniors</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2ECE7]/60">
                      {filteredCaregivers.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-[#5A6B62]">
                            No caregivers found.
                          </td>
                        </tr>
                      ) : (
                        filteredCaregivers.map((c) => (
                          <tr key={c.id} className="hover:bg-sand-50/50">
                            <td className="p-3.5 font-mono font-bold text-[#2D7A62]">{c.id}</td>
                            <td className="p-3.5 font-bold text-[#1E2A24]">{c.name}</td>
                            <td className="p-3.5 font-medium text-[#5A6B62]">{c.email}</td>
                            <td className="p-3.5 font-medium">{c.phone || 'N/A'}</td>
                            <td className="p-3.5 font-bold text-[#2D7A62]">{c.relationship}</td>
                            <td className="p-3.5">
                              <span className="font-bold text-[#1E2A24]">{c.linked_patient_names}</span>
                            </td>
                            <td className="p-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => handleDeleteCaregiver(c.id, c.name)}
                                className="px-2 py-1 rounded-lg text-[11px] font-bold text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {/* ==================== TAB: ADMIN MANAGEMENT ==================== */}
          {activeTab === 'admins' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold font-outfit text-[#1E2A24]">
                    System Administrators
                  </h2>
                  <p className="text-xs text-[#5A6B62]">
                    Manage and authorize admin accounts for clinical review and platform operations.
                  </p>
                </div>

                <Button
                  onClick={() => setShowAddAdminModal(true)}
                  size="sm"
                  variant="primary"
                  className="inline-flex items-center gap-2"
                >
                  <span>➕</span>
                  <span>Add New Admin</span>
                </Button>
              </div>

              <Card className="p-0 bg-white border-2 border-[#E2ECE7] shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF9F7] border-b border-[#E2ECE7]">
                      <tr className="text-[#5A6B62] font-bold">
                        <th className="p-3.5">Admin ID</th>
                        <th className="p-3.5">Username</th>
                        <th className="p-3.5">Full Name</th>
                        <th className="p-3.5">Role</th>
                        <th className="p-3.5">Created Date</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2ECE7]/60">
                      {adminsList.map((a) => (
                        <tr key={a.id} className="hover:bg-sand-50/50">
                          <td className="p-3.5 font-mono font-bold text-[#2D7A62]">{a.id}</td>
                          <td className="p-3.5 font-bold font-mono text-[#1E2A24]">{a.username}</td>
                          <td className="p-3.5 font-bold text-[#1E2A24]">{a.name}</td>
                          <td className="p-3.5">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#EBF5F1] text-[#2D7A62] border border-[#A8D7C4]">
                              {a.role}
                            </span>
                          </td>
                          <td className="p-3.5 text-[#5A6B62]">{a.created_at}</td>
                          <td className="p-3.5 text-right">
                            {a.username === 'pooja' ? (
                              <span className="text-[11px] font-bold text-[#2D7A62] italic">Primary Admin</span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleDeleteAdmin(a.id, a.username)}
                                className="px-2 py-1 rounded-lg text-[11px] font-bold text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                Revoke
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {/* ==================== TAB: COGNITIVE GAME LOGS ==================== */}
          {activeTab === 'logs' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold font-outfit text-[#1E2A24]">
                  Cognitive Game Sessions & Telemetry
                </h2>
                <p className="text-xs text-[#5A6B62]">
                  Live clinical telemetry tracking reaction times and memory accuracy scores.
                </p>
              </div>

              <Card className="p-0 bg-white border-2 border-[#E2ECE7] shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAF9F7] border-b border-[#E2ECE7]">
                      <tr className="text-[#5A6B62] font-bold">
                        <th className="p-3.5">Session ID</th>
                        <th className="p-3.5">Patient ID</th>
                        <th className="p-3.5">Game</th>
                        <th className="p-3.5">Score</th>
                        <th className="p-3.5">Accuracy</th>
                        <th className="p-3.5">Latency</th>
                        <th className="p-3.5">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2ECE7]/60">
                      {gameLogs.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-[#5A6B62]">
                            No game telemetry sessions recorded yet. Play games in Senior Sanctuary to see live scores here!
                          </td>
                        </tr>
                      ) : (
                        gameLogs.map((g) => (
                          <tr key={g.id} className="hover:bg-sand-50/50">
                            <td className="p-3.5 font-mono text-[#5A6B62]">{g.id}</td>
                            <td className="p-3.5 font-mono font-bold text-[#2D7A62]">{g.patient_id}</td>
                            <td className="p-3.5 font-bold text-[#1E2A24]">{g.game_type}</td>
                            <td className="p-3.5 font-bold text-[#2D7A62]">{g.score} pts</td>
                            <td className="p-3.5 font-bold">{g.accuracy}%</td>
                            <td className="p-3.5">{g.reaction_time_ms} ms</td>
                            <td className="p-3.5 text-[#5A6B62]">{g.completed_at}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}
        </main>
      </div>

      {/* ==================== MODAL: ADD NEW ADMIN ==================== */}
      {showAddAdminModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#E2ECE7] shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-outfit font-extrabold text-lg text-[#1E2A24]">
                <ShieldCheckIcon className="w-5 h-5 text-[#2D7A62]" />
                <span>Add New Administrator</span>
              </div>
              <button
                type="button"
                onClick={() => setShowAddAdminModal(false)}
                className="w-8 h-8 rounded-full border border-[#E2ECE7] text-[#5A6B62] flex items-center justify-center hover:bg-sand-50 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddAdminSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={newAdminName}
                  onChange={(e) => setNewAdminName(e.target.value)}
                  placeholder="e.g. Dr. Meera Deshmukh"
                  className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-xs font-medium focus:border-[#2D7A62] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1">
                  Username *
                </label>
                <input
                  type="text"
                  required
                  value={newAdminUsername}
                  onChange={(e) => setNewAdminUsername(e.target.value.toLowerCase().replace(/\s+/g, ''))}
                  placeholder="e.g. meera"
                  className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-xs font-mono font-bold focus:border-[#2D7A62] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1">
                  Admin Password *
                </label>
                <div className="relative">
                  <input
                    type={showNewAdminPass ? "text" : "password"}
                    required
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    placeholder="At least 4 characters"
                    className="w-full px-3 py-2 pr-8 rounded-xl border border-[#E2ECE7] text-xs font-medium focus:border-[#2D7A62] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewAdminPass(!showNewAdminPass)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#5A6B62] hover:text-[#1E2A24] cursor-pointer p-1"
                    aria-label={showNewAdminPass ? "Hide password" : "Show password"}
                  >
                    {showNewAdminPass ? <EyeHiddenIcon className="w-3.5 h-3.5" /> : <EyeIcon className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2A24] mb-1">
                  Admin Role
                </label>
                <select
                  value={newAdminRole}
                  onChange={(e) => setNewAdminRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E2ECE7] text-xs font-medium focus:border-[#2D7A62] focus:outline-none bg-white"
                >
                  <option value="Super Admin">Super Admin</option>
                  <option value="Clinical Reviewer">Clinical Reviewer</option>
                  <option value="Platform Moderator">Platform Moderator</option>
                  <option value="Support Admin">Support Admin</option>
                </select>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <Button
                  type="button"
                  onClick={() => setShowAddAdminModal(false)}
                  size="sm"
                  variant="secondary"
                  className="w-1/2"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  variant="primary"
                  disabled={addingAdmin}
                  className="w-1/2"
                >
                  {addingAdmin ? 'Saving...' : 'Create Admin'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
