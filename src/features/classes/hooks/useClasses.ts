import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getClass,
  createClass,
  cancelClass,
  deleteClass,
  updateClass,
} from '@/api/classes';
import { useUiStore } from '@/stores/uiStore';
import { useNavigate } from 'react-router-dom';
import type { Class } from '@/types';

export function useClass(id: string) {
  return useQuery({
    queryKey: ['classes', id],
    queryFn: () => getClass(id),
  });
}

export function useCreateClass(sessionId: string) {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const addToast = useUiStore((s) => s.addToast);

  return useMutation({
    mutationFn: (data: Omit<Class, 'id' | 'groupId'>) => createClass(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['classes'] });
      addToast('Пара добавлена', 'success');
      navigate(`/sessions/${sessionId}`);
    },
    onError: (err: Error) => addToast(err.message, 'error'),
  });
}

export function useUpdateClass() {
  const qc = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Class> }) =>
      updateClass(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['classes'] });
      addToast('Пара обновлена', 'success');
    },
    onError: (err: Error) => addToast(err.message, 'error'),
  });
}

export function useCancelClass() {
  const qc = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  return useMutation({
    mutationFn: (id: string) => cancelClass(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['classes'] });
      addToast('Статус пары изменён', 'success');
    },
    onError: (err: Error) => addToast(err.message, 'error'),
  });
}

export function useDeleteClass() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const addToast = useUiStore((s) => s.addToast);

  return useMutation({
    mutationFn: (id: string) => deleteClass(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['classes'] });
      addToast('Пара удалена', 'success');
      navigate(-1 as unknown as string);
    },
    onError: (err: Error) => addToast(err.message, 'error'),
  });
}
