import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { noteSchema, type NoteFormData } from '@/lib/validators';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';

interface NoteFormProps {
  onSubmit: (data: NoteFormData) => void;
  isPending?: boolean;
}

export function NoteForm({ onSubmit, isPending }: NoteFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NoteFormData>({
    resolver: zodResolver(noteSchema),
    defaultValues: { text: '', deadline: null },
  });

  const handleFormSubmit = (data: NoteFormData) => {
    onSubmit(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="flex flex-col gap-3 border-t border-border pt-3"
    >
      <textarea
        {...register('text')}
        placeholder="Добавить заметку..."
        className="rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        rows={2}
      />
      {errors.text && (
        <span className="text-xs text-danger">{errors.text.message}</span>
      )}
      <Input
        label="Дедлайн (опционально)"
        type="date"
        {...register('deadline')}
      />
      <Button type="submit" size="sm" disabled={isPending}>
        {isPending ? 'Добавление...' : 'Добавить заметку'}
      </Button>
    </form>
  );
}
