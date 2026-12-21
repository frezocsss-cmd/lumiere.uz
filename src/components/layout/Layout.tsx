import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ToastHost } from '@/components/ui/ToastHost';
import { Header } from './Header';
import { Footer } from './Footer';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="flex min-h-screen flex-col bg-ivory font-sans text-ink">
      <ScrollToTop />
      <Header />
      <main className={`flex-1 ${isHome ? '' : 'pt-[78px]'}`}>
        <Outlet />
      </main>
      <Footer />
      <ToastHost />
    </div>
  );
}
