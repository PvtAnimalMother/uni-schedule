import { useQuery, useMutation } from '@tanstack/react-query';
import { getStudents, createInvite } from '@/api/group';
import { useUiStore } from '@/stores/uiStore';

export function useStudents() {
  return useQuery({
    queryKey: ['students'],
    queryFn: getStudents,
  });
}

export function useCreateInvite() {
  const addToast = useUiStore((s) => s.addToast);

  return useMutation({
    mutationFn: (name: string) => createInvite(name),
    onSuccess: () => {
      addToast('Приглашение создано', 'success');
    },
    onError: (err: Error) => addToast(err.message, 'error'),
  });
}
