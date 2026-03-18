import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from './ProtectedRoute';
import LoginPage from '../features/auth/LoginPage';
import Loader from '../components/Loader';
import ErrorBoundary from '../components/ErrorBoundary';
import { ROUTES } from '../utils/constants';

const DashboardPage = lazy(() => import('../features/dashboard/DashboardPage'));
const AnalyticsPage = lazy(() => import('../features/analytics/AnalyticsPage'));
const PatientsPage = lazy(() => import('../features/patients/PatientsPage'));

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loader />}>{children}</Suspense>
    </ErrorBoundary>
  );
}

export const router = createBrowserRouter([
  {
    path: ROUTES.LOGIN,
    element: <LoginPage />,
  },
  {
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: ROUTES.DASHBOARD,
        element: (
          <PageWrapper>
            <DashboardPage />
          </PageWrapper>
        ),
      },
      {
        path: ROUTES.ANALYTICS,
        element: (
          <PageWrapper>
            <AnalyticsPage />
          </PageWrapper>
        ),
      },
      {
        path: ROUTES.PATIENTS,
        element: (
          <PageWrapper>
            <PatientsPage />
          </PageWrapper>
        ),
      },
    ],
  },
  {
    path: '/',
    element: <Navigate to={ROUTES.DASHBOARD} replace />,
  },
  {
    path: '*',
    element: <Navigate to={ROUTES.DASHBOARD} replace />,
  },
]);
