import { useEffect, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Loading } from './ui';
import { useSettings } from '../hooks/useSettings';
import { isSampleData } from '../models/apiService';

export const PublicLayout = () => {
  const { data: settings } = useSettings();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { if (settings) document.title = `${settings.businessName}: reserve a pickleball court`; }, [settings]);

  return (
    <div className="flex min-h-screen flex-col">
      {isSampleData && <p className="bg-aqua px-5 py-1 text-center text-sm">Preview with sample data. Bookings stay in this browser only.</p>}
      <Navbar name={settings?.businessName ?? ''} />
      <main className="flex-1"><Suspense fallback={<Loading />}><Outlet /></Suspense></main>
      <Footer settings={settings} />
    </div>
  );
};
