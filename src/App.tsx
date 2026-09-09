import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Suspense, lazy, useEffect } from 'react';
import Index from './pages/Index';
import Welcome from './pages/Welcome';
import About from './pages/About';
import Projects from './pages/Projects';
import Resources from './pages/Resources';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import Feedback from './pages/Feedback';
import Admin from './pages/Admin';
import { recordPageView, recordSession } from './lib/analyticsStore';

const Blog = lazy(() => import('./pages/Blog'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));

const queryClient = new QueryClient();

function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/adminsurag2026') {
      return;
    }

    recordSession();
    recordPageView();
  }, [location.pathname]);

  return null;
}

const loadingFallback = (
  <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
    Loading...
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <>
            <AnalyticsTracker />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="/welcome" element={<Welcome />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/contact" element={<Contact />} />
              <Route
                path="/blog"
                element={
                  <Suspense fallback={loadingFallback}>
                    <Blog />
                  </Suspense>
                }
              />
              <Route
                path="/projects/:slug"
                element={
                  <Suspense fallback={loadingFallback}>
                    <ProjectDetail />
                  </Suspense>
                }
              />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/adminsurag2026" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
