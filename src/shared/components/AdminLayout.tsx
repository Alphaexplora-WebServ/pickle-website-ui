import { Suspense } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';
import { Loading } from './ui';
import { getToken, setToken } from '../models/session';

/** This redirect is for convenience. The API checks the token on every admin request. */
export const AdminLayout = () => {
  const navigate = useNavigate();
  if (!getToken()) return <Navigate to="/admin/login" replace />;
  return (
    <div className="flex min-h-screen flex-col">
      <AdminHeader onSignOut={() => { setToken(null); navigate('/admin/login'); }} />
      <div className="flex flex-1 flex-col md:flex-row">
        <AdminSidebar />
        <main className="min-w-0 flex-1 p-5 md:p-8"><Suspense fallback={<Loading />}><Outlet /></Suspense></main>
      </div>
    </div>
  );
};
