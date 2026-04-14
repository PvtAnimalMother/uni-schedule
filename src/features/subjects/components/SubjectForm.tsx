import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { subjectSchema, type SubjectFormData } from '@/lib/validators';
import { Input } from '@/components/Input';
import { Select } from '@/components/Select';
import { Button } from '@/components/Button';
import type { Teacher } from '@/types';

interface SubjectFormProps {
  teachers: Teacher[];
  defaultValues?: SubjectFormData;
  onSubmit: (data: SubjectFormData) => void;
  isPending?: boolean;
}

export function SubjectForm({
  teachers,
  defaultValues,
  onSubmit,
  isPending,
}: SubjectFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SubjectFormData>({
    resolver: zodResolver(subjectSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Название предмета"
        {...register('name')}
        error={errors.name?.message}
        placeholder="Математический анализ"
      />
      <Select
        label="Преподаватель"
        options={teachers.map((t) => ({ value: t.id, label: t.name }))}
        placeholder="Выберите преподавателя"
        {...register('teacherId')}
        error={errors.teacherId?.message}
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Сохранение...' : 'Сохранить'}
      </Button>
    </form>
  );
}
