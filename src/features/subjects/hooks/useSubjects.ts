import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSubjects, getSubject, createSubject } from '@/api/subjects';
import { useUiStore } from '@/stores/uiStore';
import { useNavigate } from 'react-router-dom';
import type { SubjectFormData } from '@/lib/validators';

export function useSubjects() {
  return useQuery({
    queryKey: ['subjects'],
    queryFn: getSubjects,
  });
}

export function useSubject(id: string) {
  return useQuery({
    queryKey: ['subjects', id],
    queryFn: () => getSubject(id),
  });
}

export function useCreateSubject() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const addToast = useUiStore((s) => s.addToast);

  return useMutation({
    mutationFn: (data: SubjectFormData) => createSubject(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['subjects'] });
      addToast('Предмет создан', 'success');
      navigate('/subjects');
    },
    onError: (err: Error) => addToast(err.message, 'error'),
  });
}
