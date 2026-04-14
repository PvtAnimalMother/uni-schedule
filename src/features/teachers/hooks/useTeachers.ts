import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTeachers, getTeacher, createTeacher } from '@/api/teachers';
import { useUiStore } from '@/stores/uiStore';
import { useNavigate } from 'react-router-dom';
import type { TeacherFormData } from '@/lib/validators';

export function useTeachers() {
  return useQuery({
    queryKey: ['teachers'],
    queryFn: getTeachers,
  });
}

export function useTeacher(id: string) {
  return useQuery({
    queryKey: ['teachers', id],
    queryFn: () => getTeacher(id),
  });
}

export function useCreateTeacher() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const addToast = useUiStore((s) => s.addToast);

  return useMutation({
    mutationFn: (data: TeacherFormData) => createTeacher(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['teachers'] });
      addToast('Преподаватель добавлен', 'success');
      navigate('/teachers');
    },
    onError: (err: Error) => addToast(err.message, 'error'),
  });
}
