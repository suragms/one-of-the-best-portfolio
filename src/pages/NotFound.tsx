import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '../components/Seo';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 text-white">
      <Seo
        path={location.pathname}
        title="Page not found"
        description="The requested page could not be found."
        noIndex
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.12),transparent_30%)]" />
      <div className="relative z-10 max-w-xl rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 text-center shadow-2xl shadow-slate-950/30">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300">404</p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white">Page not found</h1>
        <p className="mt-4 text-sm font-medium leading-7 text-slate-400">
          The route you opened does not exist or may have moved during the portfolio update.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          <ArrowLeft size={18} />
          Return home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
