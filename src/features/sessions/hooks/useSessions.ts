import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSessions, getSession, createSession } from '@/api/sessions';
import { useUiStore } from '@/stores/uiStore';
import { useNavigate } from 'react-router-dom';
import type { SessionFormData } from '@/lib/validators';

export function useSessions() {
  return useQuery({
    queryKey: ['sessions'],
    queryFn: getSessions,
  });
}

export function useSession(id: string) {
  return useQuery({
    queryKey: ['sessions', id],
    queryFn: () => getSession(id),
  });
}

export function useCreateSession() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const addToast = useUiStore((s) => s.addToast);

  return useMutation({
    mutationFn: (data: SessionFormData) => createSession(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
      addToast('Сессия создана', 'success');
      navigate('/sessions');
    },
    onError: (err: Error) => addToast(err.message, 'error'),
  });
}
