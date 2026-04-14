import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createNote, deleteNote } from '@/api/notes';
import { useUiStore } from '@/stores/uiStore';

export function useCreateNote(classId: string) {
  const qc = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  return useMutation({
    mutationFn: (data: { text: string; deadline: string | null }) =>
      createNote({ classId, ...data }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['notes'] });
      addToast('Заметка добавлена', 'success');
    },
    onError: (err: Error) => addToast(err.message, 'error'),
  });
}

export function useDeleteNote(classId: string) {
  const qc = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  return useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['notes', { class_id: classId }] });
      addToast('Заметка удалена', 'success');
    },
    onError: (err: Error) => addToast(err.message, 'error'),
  });
}
