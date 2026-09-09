import React, { useEffect, useState } from 'react';
import { getAnalytics, type AnalyticsSnapshot } from '../lib/analyticsStore';
import { Eye, Users, Calendar, TrendingUp, Lock, LogOut, Shield, Search, ExternalLink } from 'lucide-react';

const SEARCH_CONSOLE_URL = 'https://search.google.com/search-console?resource_id=https%3A%2F%2Fsurag-portfolio.web.app%2F';

const ADMIN_PASSWORD = 'Surag@ms2026A';
const ADMIN_SESSION_KEY = 'surag_admin_authenticated';

function AdminDashboard({ data, onLogout }: { data: AnalyticsSnapshot; onLogout: () => void }) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Shield size={22} className="text-blue-400" />
          Analytics dashboard
        </h2>
        <button
          type="button"
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg text-sm font-medium transition-colors"
        >
          <LogOut size={18} />
          Log out
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 bg-slate-800/50 rounded-2xl border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
              <Eye size={20} />
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total page views</span>
          </div>
          <p className="text-3xl font-bold text-white">{data.totalPageViews.toLocaleString()}</p>
        </div>

        <div className="p-6 bg-slate-800/50 rounded-2xl border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400">
              <Users size={20} />
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total visitors</span>
          </div>
          <p className="text-3xl font-bold text-white">{data.totalVisitors.toLocaleString()}</p>
          <p className="text-xs text-slate-500 mt-1">Sessions (unique visits)</p>
        </div>

        <div className="p-6 bg-slate-800/50 rounded-2xl border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
              <Calendar size={20} />
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Views today</span>
          </div>
          <p className="text-3xl font-bold text-white">{data.viewsToday.toLocaleString()}</p>
        </div>

        <div className="p-6 bg-slate-800/50 rounded-2xl border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
              <TrendingUp size={20} />
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Last 7 days</span>
          </div>
          <p className="text-3xl font-bold text-white">{data.viewsThisWeek.toLocaleString()}</p>
        </div>
      </div>

      {/* Google Search Console */}
      <a
        href={SEARCH_CONSOLE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block p-6 bg-slate-800/50 rounded-2xl border border-white/10 hover:border-white/20 transition-colors group"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
              <Search size={24} />
            </div>
            <div>
              <h3 className="font-bold text-white group-hover:text-amber-300 transition-colors">Google Search insight</h3>
              <p className="text-sm text-slate-500 mt-0.5">
                Impressions, clicks & position for surag-portfolio.web.app
              </p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-slate-400 group-hover:text-white group-hover:border-white/20 transition-colors shrink-0">
            Open Search Console
            <ExternalLink size={16} />
          </span>
        </div>
      </a>

      <div className="p-4 bg-slate-800/30 rounded-xl border border-white/5">
        <p className="text-xs text-slate-500">
          Last updated: {data.lastUpdated ? new Date(data.lastUpdated).toLocaleString() : '—'}
        </p>
        <p className="text-xs text-slate-600 mt-1">
          Data is stored locally in the browser. Clearing site data will reset counts.
        </p>
      </div>
    </div>
  );
}

const Admin = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [data, setData] = useState<AnalyticsSnapshot | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      if (sessionStorage.getItem(ADMIN_SESSION_KEY) === '1') {
        setAuthenticated(true);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    setData(getAnalytics());
    const interval = setInterval(() => setData(getAnalytics()), 5000);
    return () => clearInterval(interval);
  }, [authenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password === ADMIN_PASSWORD) {
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      } catch {
        // ignore
      }
      setAuthenticated(true);
      setPassword('');
      setData(getAnalytics());
    } else {
      setError('Incorrect password.');
    }
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
    setAuthenticated(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 selection:bg-blue-500/20 selection:text-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {!authenticated ? (
          <div className="p-8 md:p-12 bg-slate-800/50 backdrop-blur-sm border border-white/10 rounded-2xl shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                <Lock size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Admin access</h1>
                <p className="text-sm text-slate-500">Enter the secret password to view analytics.</p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-password" className="block text-sm font-medium text-slate-400 mb-2">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  autoComplete="current-password"
                />
              </div>
              {error && <p className="text-sm text-red-400">{error}</p>}
              <button
                type="submit"
                className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-colors"
              >
                Unlock dashboard
              </button>
            </form>
          </div>
        ) : (
          <div className="p-8 md:p-12 bg-slate-800/30 backdrop-blur-sm border border-white/10 rounded-2xl shadow-xl">
            {data ? <AdminDashboard data={data} onLogout={handleLogout} /> : <p className="text-slate-500">Loading…</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
