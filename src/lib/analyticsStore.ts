/**
 * Client-side analytics: page views and visitor (session) count.
 * Data is stored in localStorage. No backend required.
 */

const STORAGE_KEY = 'surag_portfolio_analytics';
const SESSION_KEY = 'surag_portfolio_session_marked';

export interface AnalyticsSnapshot {
  totalPageViews: number;
  totalVisitors: number;
  viewsToday: number;
  viewsThisWeek: number;
  lastUpdated: string;
  dailyViews: Record<string, number>;
}

const defaultSnapshot: AnalyticsSnapshot = {
  totalPageViews: 0,
  totalVisitors: 0,
  viewsToday: 0,
  viewsThisWeek: 0,
  lastUpdated: new Date().toISOString(),
  dailyViews: {},
};

function getStored(): AnalyticsSnapshot {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultSnapshot };
    const parsed = JSON.parse(raw) as AnalyticsSnapshot;
    return {
      totalPageViews: typeof parsed.totalPageViews === 'number' ? parsed.totalPageViews : 0,
      totalVisitors: typeof parsed.totalVisitors === 'number' ? parsed.totalVisitors : 0,
      viewsToday: typeof parsed.viewsToday === 'number' ? parsed.viewsToday : 0,
      viewsThisWeek: typeof parsed.viewsThisWeek === 'number' ? parsed.viewsThisWeek : 0,
      lastUpdated: parsed.lastUpdated || defaultSnapshot.lastUpdated,
      dailyViews: parsed.dailyViews && typeof parsed.dailyViews === 'object' ? parsed.dailyViews : {},
    };
  } catch {
    return { ...defaultSnapshot };
  }
}

function getDateKey(d: Date = new Date()): string {
  return d.toISOString().slice(0, 10);
}

function save(snap: AnalyticsSnapshot) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snap));
  } catch {
    // ignore
  }
}

/** Call once per page view (e.g. on route change). */
export function recordPageView(): void {
  const snap = getStored();
  const now = new Date();
  const todayKey = getDateKey(now);

  snap.totalPageViews += 1;
  snap.lastUpdated = now.toISOString();
  snap.dailyViews[todayKey] = (snap.dailyViews[todayKey] || 0) + 1;
  snap.viewsToday = snap.dailyViews[todayKey] || 0;

  const weekAgo = new Date(now);
  weekAgo.setDate(weekAgo.getDate() - 7);
  snap.viewsThisWeek = 0;
  for (const [key, val] of Object.entries(snap.dailyViews)) {
    if (key >= getDateKey(weekAgo)) snap.viewsThisWeek += val;
  }

  save(snap);
}

/** Call once per session (browser tab session) to count a unique visitor. */
export function recordSession(): void {
  try {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    return;
  }
  const snap = getStored();
  snap.totalVisitors += 1;
  snap.lastUpdated = new Date().toISOString();
  save(snap);
}

export function getAnalytics(): AnalyticsSnapshot {
  const snap = getStored();
  const now = new Date();
  const todayKey = getDateKey(now);
  snap.viewsToday = snap.dailyViews[todayKey] || 0;
  const weekAgo = new Date(now);
  weekAgo.setDate(weekAgo.getDate() - 7);
  snap.viewsThisWeek = 0;
  for (const [key, val] of Object.entries(snap.dailyViews)) {
    if (key >= getDateKey(weekAgo)) snap.viewsThisWeek += val;
  }
  return snap;
}
