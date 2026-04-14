import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { loginApi } from '@/api/auth';
import { useAuthStore } from '@/stores/authStore';
import { useUiStore } from '@/stores/uiStore';

export function useLogin() {
  const navigate = useNavigate();
  const authLogin = useAuthStore((s) => s.login);
  const addToast = useUiStore((s) => s.addToast);

  return useMutation({
    mutationFn: ({ login, password }: { login: string; password: string }) =>
      loginApi(login, password),
    onSuccess: (data) => {
      authLogin(data.user, data.accessToken);
      addToast('Вход выполнен', 'success');
      if (data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/sessions');
      }
    },
    onError: (error: Error) => {
      addToast(error.message, 'error');
    },
  });
}

export function useLogout() {
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);

  return () => {
    logout();
    navigate('/login');
  };
}
