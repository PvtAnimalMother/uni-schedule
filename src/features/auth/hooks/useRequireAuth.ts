import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';

export function useRequireAuth(requireAdmin = false) {
  const user = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token || !user) {
      navigate('/login', { replace: true });
    } else if (requireAdmin && user.role !== 'admin') {
      navigate('/sessions', { replace: true });
    }
  }, [token, user, requireAdmin, navigate]);

  return { user, token };
}
