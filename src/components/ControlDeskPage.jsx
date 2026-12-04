import React, { useState, useEffect } from 'react';
import {
  ShieldCheck, Lock, KeyRound, Database, Activity, Download,
  Search, RefreshCw, LogOut, CheckCircle2, AlertTriangle,
  Smartphone, Eye, EyeOff, ArrowLeft, Server, QrCode, Target, Save
} from 'lucide-react';

export default function ControlDeskPage({ adminTitle = 'Royal Control Desk' }) {
  const [authState, setAuthState] = useState({
    loading: true,
    authenticated: false,
    username: '',
    twoFactorActive: false,
    title: adminTitle,
  });

  // Login states
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [requires2FA, setRequires2FA] = useState(false);
  const [challengeToken, setChallengeToken] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Dashboard states
  const [activeTab, setActiveTab] = useState('orders');
  const [ordersData, setOrdersData] = useState({
    orders: [],
    stats: { totalRevenueInr: 0, paidCount: 0, pendingCount: 0, totalCount: 0 },
    dbConnected: false,
    dbReason: '',
  });
  const [diagnostics, setDiagnostics] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loadingData, setLoadingData] = useState(false);

  // 2FA Setup states
  const [totpSetup, setTotpSetup] = useState(null);
  const [testOtp, setTestOtp] = useState('');
  const [testOtpResult, setTestOtpResult] = useState(null);

  // Meta Pixel & Marketing Settings states
  const [pixelSettings, setPixelSettings] = useState({
    metaPixelId: '',
    metaPixelEnabled: false,
    metaPixelHeading: 'Meta Pixel & Ads Tracking',
  });
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState(null);

  const checkSession = async () => {
    try {
      const res = await fetch('/api/admin?action=status', { credentials: 'include' });
      const data = await res.json();
      setAuthState({
        loading: false,
        authenticated: Boolean(data.authenticated),
        username: data.username || '',
        twoFactorActive: Boolean(data.twoFactorActive),
        title: data.adminTitle || adminTitle,
      });
    } catch {
      setAuthState((prev) => ({ ...prev, loading: false }));
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  useEffect(() => {
    if (authState.authenticated) {
      loadOrders();
      loadDiagnostics();
      loadSettings();
    }
  }, [authState.authenticated]);

  const loadSettings = async () => {
    try {
      const res = await fetch('/api/admin?action=settings', { credentials: 'include' });
      const data = await res.json();
      if (data.success && data.settings) {
        setPixelSettings({
          metaPixelId: data.settings.metaPixelId || '',
          metaPixelEnabled: Boolean(data.settings.metaPixelEnabled),
          metaPixelHeading: data.settings.metaPixelHeading || 'Meta Pixel & Ads Tracking',
        });
      }
    } catch (err) {
      console.error('Failed to load settings:', err);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsMessage(null);
    try {
      const res = await fetch('/api/admin?action=save-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(pixelSettings),
      });
      const data = await res.json();
      if (data.success) {
        setSettingsMessage({ ok: true, text: data.message });
        if (data.settings) setPixelSettings(data.settings);
      } else {
        setSettingsMessage({ ok: false, text: data.error || 'Failed to save Meta Pixel settings.' });
      }
    } catch {
      setSettingsMessage({ ok: false, text: 'Network error while saving settings.' });
    } finally {
      setSavingSettings(false);
    }
  };

  const loadOrders = async () => {
    setLoadingData(true);
    try {
      const res = await fetch('/api/admin?action=orders', { credentials: 'include' });
      const data = await res.json();
      if (data.success) {
        setOrdersData({
          orders: data.orders || [],
          stats: data.stats || { totalRevenueInr: 0, paidCount: 0, pendingCount: 0, totalCount: 0 },
          dbConnected: Boolean(data.dbConnected),
          dbReason: data.dbReason || '',
        });
      }
    } catch (err) {
      console.error('Failed to load orders:', err);
    } finally {
      setLoadingData(false);
    }
  };

  const loadDiagnostics = async () => {
    try {
      const res = await fetch('/api/admin?action=diagnostics', { credentials: 'include' });
      const data = await res.json();
      if (data.success) {
        setDiagnostics(data.diagnostics);
      }
    } catch (err) {
      console.error('Failed to load diagnostics:', err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin?action=login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!data.success) {
        setAuthError(data.error || 'Login failed');
        return;
      }
      if (data.requires2FA) {
        setChallengeToken(data.challengeToken);
        setRequires2FA(true);
      } else {
        await checkSession();
        if (data.needs2faSetup) setActiveTab('security-2fa');
      }
    } catch {
      setAuthError('Could not reach authentication server.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerify2FA = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin?action=verify-2fa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ challengeToken, code: otpCode }),
      });
      const data = await res.json();
      if (!data.success) {
        setAuthError(data.error || 'Invalid 2FA code');
        return;
      }
      await checkSession();
    } catch {
      setAuthError('2FA verification request failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin?action=logout', { method: 'POST', credentials: 'include' });
    setRequires2FA(false);
    setOtpCode('');
    setPassword('');
    setAuthState((prev) => ({ ...prev, authenticated: false }));
  };

  const handleGenerate2faQr = async () => {
    setTestOtpResult(null);
    const res = await fetch('/api/admin?action=setup-2fa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({}),
    });
    const data = await res.json();
    if (data.success) setTotpSetup(data);
  };

  const handleVerifyTestOtp = async (e) => {
    e.preventDefault();
    if (!totpSetup?.secret) return;
    const res = await fetch('/api/admin?action=setup-2fa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ verifySecret: totpSetup.secret, testCode: testOtp }),
    });
    const data = await res.json();
    setTestOtpResult(data);
  };

  const filteredOrders = ordersData.orders.filter((o) => {
    const matchesStatus = statusFilter === 'ALL' || o.paymentStatus === statusFilter;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      !term ||
      o.customerName?.toLowerCase().includes(term) ||
      o.customerPhone?.toLowerCase().includes(term) ||
      o.customerEmail?.toLowerCase().includes(term) ||
      o.orderId?.toLowerCase().includes(term) ||
      o.paymentId?.toLowerCase().includes(term);
    return matchesStatus && matchesSearch;
  });

  const exportCsv = () => {
    if (filteredOrders.length === 0) return;
    const headers = ['ID', 'Order ID', 'Payment ID', 'Customer', 'Phone', 'Email', 'Product', 'Amount (INR)', 'Status', 'Source', 'Date'];
    const rows = filteredOrders.map((o) => [
      o.id,
      o.orderId,
      o.paymentId,
      `"${o.customerName}"`,
      `"${o.customerPhone}"`,
      `"${o.customerEmail}"`,
      `"${o.serviceName}"`,
      o.amount,
      o.paymentStatus,
      o.verificationSource,
      o.createdAt ? new Date(o.createdAt).toLocaleString('en-IN') : '',
    ]);
    const csv = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const a = document.createElement('a');
    a.href = encodeURI(csv);
    a.download = `royal_spa_academy_orders_${Date.now()}.csv`;
    a.click();
  };

  if (authState.loading) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center text-stone-300 text-sm">
        <RefreshCw className="w-5 h-5 animate-spin text-amber-500 mr-2" />
        Verifying security session...
      </div>
    );
  }

  // ===== UNAUTHENTICATED LOGIN + 2FA SCREEN =====
  if (!authState.authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-950 via-stone-900 to-stone-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl overflow-hidden">
          <div className="p-6 border-b border-stone-800 bg-stone-950/60 flex items-center gap-3">
            <img
              src="/images/royal-spa-logo.png"
              alt="Logo"
              className="w-11 h-11 rounded-xl border border-amber-700/40 object-cover"
            />
            <div>
              <h1 className="font-serif text-xl font-bold text-white">{authState.title}</h1>
              <p className="text-xs text-amber-400 flex items-center gap-1">
                <Lock className="w-3 h-3" /> Protected Owner Portal &amp; 2FA Gate
              </p>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {authError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            {!requires2FA ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5">Owner Username</label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter admin username"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter admin password"
                      className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 pr-10 text-sm text-white focus:outline-none focus:border-amber-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-200"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-sm shadow-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Verifying...' : 'Sign In Securely'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerify2FA} className="space-y-4">
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5">
                  <Smartphone className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>Open <b>Google Authenticator</b> / <b>Authy</b> and enter the 6-digit verification code.</span>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5">6-Digit 2FA Code</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    required
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="000000"
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl px-4 py-3 text-center tracking-[0.5em] font-mono text-xl text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => { setRequires2FA(false); setOtpCode(''); setAuthError(''); }}
                    className="px-4 py-3 rounded-xl border border-stone-700 text-stone-300 text-xs font-semibold hover:bg-stone-800"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={submitting || otpCode.length !== 6}
                    className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? 'Verifying 2FA...' : 'Verify & Unlock'}
                  </button>
                </div>
              </form>
            )}

            <div className="pt-3 border-t border-stone-800 flex items-center justify-between text-xs text-stone-500">
              <a href="/" className="hover:text-stone-300 flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Website
              </a>
              <span className="flex items-center gap-1 text-emerald-500">
                <ShieldCheck className="w-3.5 h-3.5" /> 2FA Protected
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===== AUTHENTICATED OWNER DASHBOARD =====
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      {/* Top Bar */}
      <header className="bg-stone-900 border-b border-stone-800 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/images/royal-spa-logo.png" alt="Logo" className="w-9 h-9 rounded-lg object-cover border border-amber-700/40" />
            <div>
              <h1 className="font-serif font-bold text-base sm:text-lg text-white leading-tight">{authState.title}</h1>
              <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Signed in as {authState.username}
                {authState.twoFactorActive ? ' • 2FA Active' : ' • 2FA Pending Setup'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a href="/" className="px-3 py-1.5 rounded-lg border border-stone-700 text-xs text-stone-300 hover:text-white hidden sm:inline-block">
              View Site
            </a>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-rose-900/60 border border-stone-700 text-xs text-stone-200 flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-stone-800 pb-3">
          {[
            { id: 'orders', label: 'Orders & Database', icon: Database },
            { id: 'meta-pixel', label: 'Meta Pixel & Tracking', icon: Target },
            { id: 'diagnostics', label: 'Razorpay & Security Diagnostics', icon: Activity },
            { id: 'security-2fa', label: '2FA Security Setup', icon: KeyRound },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-amber-700 text-white shadow'
                    : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ORDERS & DATABASE */}
        {activeTab === 'orders' && (
          <div className="space-y-5">
            {!ordersData.dbConnected && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block">MongoDB Atlas Not Connected Yet</strong>
                  <span>{ordersData.dbReason || 'Add MONGODB_URI in Vercel Environment Variables to store and view live order records permanently.'}</span>
                </div>
              </div>
            )}

            {/* KPI Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4">
                <span className="text-xs text-stone-400 block">Total Revenue</span>
                <span className="text-2xl font-serif font-bold text-emerald-400">₹{ordersData.stats.totalRevenueInr}</span>
              </div>
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4">
                <span className="text-xs text-stone-400 block">Paid E-Books</span>
                <span className="text-2xl font-serif font-bold text-white">{ordersData.stats.paidCount}</span>
              </div>
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4">
                <span className="text-xs text-stone-400 block">Pending / Attempted</span>
                <span className="text-2xl font-serif font-bold text-amber-400">{ordersData.stats.pendingCount}</span>
              </div>
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4">
                <span className="text-xs text-stone-400 block">Database Status</span>
                <span className={`text-sm font-bold flex items-center gap-1.5 mt-1 ${ordersData.dbConnected ? 'text-emerald-400' : 'text-amber-400'}`}>
                  <Server className="w-4 h-4" />
                  {ordersData.dbConnected ? 'Connected' : 'Pending URI'}
                </span>
              </div>
            </div>

            {/* Filter + Export */}
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-stone-900 border border-stone-800 p-4 rounded-2xl">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-stone-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search name, phone, email, order ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-200"
                >
                  <option value="ALL">All Status</option>
                  <option value="PAID">Paid Only</option>
                  <option value="CREATED">Pending</option>
                  <option value="FAILED">Failed</option>
                </select>
                <button onClick={loadOrders} className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs flex items-center gap-1.5 cursor-pointer">
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} /> Refresh
                </button>
                <button
                  onClick={exportCsv}
                  disabled={filteredOrders.length === 0}
                  className="px-3.5 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-950/70 text-stone-400 uppercase text-[10px]">
                  <tr>
                    <th className="p-3.5">Date</th>
                    <th className="p-3.5">Customer</th>
                    <th className="p-3.5">Order / Payment ID</th>
                    <th className="p-3.5">Amount</th>
                    <th className="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="p-8 text-center text-stone-500">
                        No records found yet.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((o, idx) => (
                      <tr key={o.orderId || idx} className="hover:bg-stone-800/40">
                        <td className="p-3.5 text-stone-400 whitespace-nowrap">
                          {o.createdAt ? new Date(o.createdAt).toLocaleString('en-IN') : '-'}
                        </td>
                        <td className="p-3.5">
                          <div className="font-semibold text-white">{o.customerName}</div>
                          <div className="text-stone-400 text-[11px]">{o.customerPhone} • {o.customerEmail}</div>
                        </td>
                        <td className="p-3.5 font-mono text-[11px]">
                          <div className="text-stone-200">{o.orderId}</div>
                          <div className="text-stone-500">{o.paymentId}</div>
                        </td>
                        <td className="p-3.5 font-bold text-white">₹{o.amount}</td>
                        <td className="p-3.5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            o.paymentStatus === 'PAID'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : o.paymentStatus === 'FAILED'
                              ? 'bg-rose-500/20 text-rose-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}>
                            {o.paymentStatus}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: RAZORPAY & SECURITY DIAGNOSTICS */}
        {activeTab === 'diagnostics' && diagnostics && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-3">
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-amber-400" /> Razorpay Gateway Diagnostics
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-stone-800">
                    <span className="text-stone-400">Gateway Mode</span>
                    <span className="font-bold text-emerald-400">{diagnostics.razorpay.mode}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-stone-800">
                    <span className="text-stone-400">Public Key ID (Masked)</span>
                    <span className="font-mono text-stone-200">{diagnostics.razorpay.keyIdMasked}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-stone-800">
                    <span className="text-stone-400">Key Secret Protection</span>
                    <span className="text-emerald-400 font-semibold">{diagnostics.razorpay.keySecretStatus}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-stone-800">
                    <span className="text-stone-400">Live Server Connectivity</span>
                    <span className={diagnostics.razorpay.apiConnectivity.reachable ? 'text-emerald-400 font-semibold' : 'text-amber-400'}>
                      {diagnostics.razorpay.apiConnectivity.status}
                    </span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-stone-800">
                    <span className="text-stone-400">Webhook Secret</span>
                    <span className="text-stone-200">{diagnostics.razorpay.webhookSecretStatus}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-stone-400">Price Lock Enforcement</span>
                    <span className="text-emerald-400 font-semibold">{diagnostics.razorpay.serverPriceLock}</span>
                  </div>
                </div>
              </div>

              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-3">
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" /> Full Security Audit
                </h3>
                <div className="space-y-2 text-xs">
                  {Object.entries(diagnostics.security).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between py-1.5 border-b border-stone-800">
                      <span className="text-stone-400 capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="text-emerald-400 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {String(v)}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-1.5">
                    <span className="text-stone-400">Database Latency</span>
                    <span className="text-stone-200 font-mono">{diagnostics.database.latencyMs} ms ({diagnostics.database.status})</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Webhook & Security Logs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-3">
                <h4 className="font-serif text-base font-bold text-white">Recent Razorpay Webhook Events</h4>
                {(!diagnostics.recentWebhooks || diagnostics.recentWebhooks.length === 0) ? (
                  <p className="text-xs text-stone-500">No webhook events logged yet.</p>
                ) : (
                  <div className="space-y-2 text-xs">
                    {diagnostics.recentWebhooks.map((w, idx) => (
                      <div key={idx} className="flex items-center justify-between py-1.5 border-b border-stone-800">
                        <span className="font-mono text-stone-200">{w.event} • {w.orderId || '-'}</span>
                        <span className={w.verified ? 'text-emerald-400' : 'text-rose-400'}>
                          {w.verified ? 'Verified' : 'Rejected'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-3">
                <h4 className="font-serif text-base font-bold text-white">Admin &amp; 2FA Security Audit Logs</h4>
                {(!diagnostics.recentSecurityLogs || diagnostics.recentSecurityLogs.length === 0) ? (
                  <p className="text-xs text-stone-500">No security events logged yet.</p>
                ) : (
                  <div className="space-y-2 text-xs">
                    {diagnostics.recentSecurityLogs.map((s, idx) => (
                      <div key={idx} className="flex items-center justify-between py-1.5 border-b border-stone-800">
                        <span className="font-mono text-stone-200">{s.event} ({s.username || '-'})</span>
                        <span className="text-stone-400">{s.ip}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: META PIXEL & ADS TRACKING */}
        {activeTab === 'meta-pixel' && (
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 max-w-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Target className="w-6 h-6 text-amber-400" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">
                    {pixelSettings.metaPixelHeading || 'Meta Pixel & Ads Tracking'}
                  </h3>
                  <p className="text-xs text-stone-400">
                    Connect Facebook / Instagram Ads Pixel directly without touching any code.
                  </p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                pixelSettings.metaPixelEnabled && pixelSettings.metaPixelId
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-stone-800 text-stone-400'
              }`}>
                {pixelSettings.metaPixelEnabled && pixelSettings.metaPixelId ? 'Active Live' : 'Disabled'}
              </span>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                  Section Heading / Label
                </label>
                <input
                  type="text"
                  value={pixelSettings.metaPixelHeading}
                  onChange={(e) => setPixelSettings({ ...pixelSettings, metaPixelHeading: e.target.value })}
                  placeholder="Meta Pixel & Ads Tracking"
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                  Meta Pixel ID (15–16 Digits from Meta Events Manager)
                </label>
                <input
                  type="text"
                  value={pixelSettings.metaPixelId}
                  onChange={(e) => setPixelSettings({ ...pixelSettings, metaPixelId: e.target.value.replace(/\D/g, '') })}
                  placeholder="e.g. 123456789012345"
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 font-mono text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-stone-950 border border-stone-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pixelSettings.metaPixelEnabled}
                  onChange={(e) => setPixelSettings({ ...pixelSettings, metaPixelEnabled: e.target.checked })}
                  className="w-4 h-4 accent-amber-600"
                />
                <div className="text-xs">
                  <span className="font-semibold text-white block">Enable Meta Pixel Tracking on Website</span>
                  <span className="text-stone-400">Automatically fires PageView, InitiateCheckout, and Purchase (₹199 INR).</span>
                </div>
              </label>

              {settingsMessage && (
                <div className={`p-3 rounded-xl text-xs ${
                  settingsMessage.ok
                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-500/10 border border-rose-500/30 text-rose-300'
                }`}>
                  {settingsMessage.text}
                </div>
              )}

              <button
                type="submit"
                disabled={savingSettings}
                className="px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{savingSettings ? 'Saving...' : 'Save Meta Pixel Settings'}</span>
              </button>
            </form>

            <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 text-xs space-y-1.5 text-stone-300">
              <div className="font-bold text-white mb-1">Automatic Conversion Events Wired:</div>
              <div>• <b>PageView</b> — Fires on homepage load</div>
              <div>• <b>InitiateCheckout</b> — Fires when customer clicks Pay ₹199</div>
              <div>• <b>Purchase (₹199 INR)</b> — Fires only after verified Razorpay payment</div>
            </div>
          </div>
        )}

        {/* TAB 3: 2FA SETUP */}
        {activeTab === 'security-2fa' && (
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 max-w-xl space-y-4">
            <div className="flex items-center gap-2.5">
              <QrCode className="w-6 h-6 text-amber-400" />
              <div>
                <h3 className="font-serif text-lg font-bold text-white">Google Authenticator 2FA Setup</h3>
                <p className="text-xs text-stone-400">
                  Current Status:{' '}
                  <b className={authState.twoFactorActive ? 'text-emerald-400' : 'text-amber-400'}>
                    {authState.twoFactorActive ? 'Active & Enforced' : 'Not Enforced Yet'}
                  </b>
                </p>
              </div>
            </div>

            <button
              onClick={handleGenerate2faQr}
              className="px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold cursor-pointer"
            >
              Generate 2FA QR Code &amp; Secret
            </button>

            {totpSetup && (
              <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <img src={totpSetup.qrDataUrl} alt="2FA QR Code" className="w-40 h-40 rounded-xl bg-white p-2" />
                  <div className="text-xs space-y-2 text-stone-300">
                    <p>1. Scan this QR code in <b>Google Authenticator</b> or <b>Authy</b>.</p>
                    <p>2. Copy this secret and save it in Vercel Environment Variables as <b>ADMIN_TOTP_SECRET</b>:</p>
                    <div className="p-2 rounded-lg bg-stone-900 border border-stone-700 font-mono text-amber-300 break-all select-all">
                      {totpSetup.secret}
                    </div>
                  </div>
                </div>

                <form onSubmit={handleVerifyTestOtp} className="flex gap-2 pt-2 border-t border-stone-800">
                  <input
                    type="text"
                    maxLength={6}
                    value={testOtp}
                    onChange={(e) => setTestOtp(e.target.value.replace(/\D/g, ''))}
                    placeholder="Test 6-digit code"
                    className="bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-xs font-mono text-white w-44"
                  />
                  <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer">
                    Test Code
                  </button>
                </form>
                {testOtpResult && (
                  <p className={`text-xs ${testOtpResult.verified ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {testOtpResult.message}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
