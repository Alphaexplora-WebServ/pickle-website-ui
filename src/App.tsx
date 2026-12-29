import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PublicLayout } from './shared/components/PublicLayout';
import { AdminLayout } from './shared/components/AdminLayout';
import { Loading } from './shared/components/ui';

const Home = lazy(() => import('./features/home/views/Home'));
const Courts = lazy(() => import('./features/courts/views/Courts'));
const Book = lazy(() => import('./features/book/views/Book'));
const Privacy = lazy(() => import('./features/privacy/views/Privacy'));
const AdminLogin = lazy(() => import('./features/adminLogin/views/AdminLogin'));
const AdminBookings = lazy(() => import('./features/adminBookings/views/AdminBookings'));
const AdminCourts = lazy(() => import('./features/adminCourts/views/AdminCourts'));
const AdminGallery = lazy(() => import('./features/adminGallery/views/AdminGallery'));
const AdminSettings = lazy(() => import('./features/adminSettings/views/AdminSettings'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/courts" element={<Courts />} />
              <Route path="/book" element={<Book />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="*" element={<Home />} />
            </Route>
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminBookings />} />
              <Route path="courts" element={<AdminCourts />} />
              <Route path="gallery" element={<AdminGallery />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  );
}
