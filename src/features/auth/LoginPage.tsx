import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import Card from '../../components/Card';
import LoginForm from './LoginForm';
import { useAuthStore } from '../../store/authStore';
import { ROUTES } from '../../utils/constants';

export default function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading, error, login, clearError } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.DASHBOARD, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  function handleLogin(email: string, password: string) {
    login(email, password);
  }

  return (
    <AuthLayout>
      <Card padding="lg">
        <h2 className="mb-6 text-center text-lg font-semibold text-slate-900">
          Sign in to your account
        </h2>
        <LoginForm onSubmit={handleLogin} isLoading={isLoading} error={error} />
      </Card>
    </AuthLayout>
  );
}
