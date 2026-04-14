import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { sessionSchema, type SessionFormData } from '@/lib/validators';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';

interface SessionFormProps {
  defaultValues?: SessionFormData;
  onSubmit: (data: SessionFormData) => void;
  isPending?: boolean;
}

export function SessionForm({
  defaultValues,
  onSubmit,
  isPending,
}: SessionFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SessionFormData>({
    resolver: zodResolver(sessionSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Название сессии"
        {...register('name')}
        error={errors.name?.message}
        placeholder="Весенняя сессия 2026"
      />
      <Input
        label="Дата начала"
        type="date"
        {...register('startDate')}
        error={errors.startDate?.message}
      />
      <Input
        label="Дата окончания"
        type="date"
        {...register('endDate')}
        error={errors.endDate?.message}
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Сохранение...' : 'Сохранить'}
      </Button>
    </form>
  );
}
