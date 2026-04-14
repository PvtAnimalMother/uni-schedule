import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { classSchema, type ClassFormData } from '@/lib/validators';
import { Input } from '@/components/Input';
import { Select } from '@/components/Select';
import { Button } from '@/components/Button';
import type { Subject } from '@/types';

interface ClassFormProps {
  subjects: Subject[];
  defaultValues?: Partial<ClassFormData>;
  onSubmit: (data: ClassFormData) => void;
  isPending?: boolean;
}

export function ClassForm({
  subjects,
  defaultValues,
  onSubmit,
  isPending,
}: ClassFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClassFormData>({
    resolver: zodResolver(classSchema),
    defaultValues: {
      type: 'lecture',
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Select
        label="Предмет"
        options={subjects.map((s) => ({ value: s.id, label: s.name }))}
        placeholder="Выберите предмет"
        {...register('subjectId')}
        error={errors.subjectId?.message}
      />
      <Input
        label="Дата"
        type="date"
        {...register('date')}
        error={errors.date?.message}
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Начало"
          type="time"
          {...register('startTime')}
          error={errors.startTime?.message}
        />
        <Input
          label="Окончание"
          type="time"
          {...register('endTime')}
          error={errors.endTime?.message}
        />
      </div>
      <Input
        label="Кабинет"
        {...register('room')}
        error={errors.room?.message}
        placeholder="каб. 305"
      />
      <Select
        label="Тип"
        options={[
          { value: 'lecture', label: 'Лекция' },
          { value: 'practice', label: 'Практика' },
          { value: 'exam', label: 'Экзамен' },
          { value: 'credit', label: 'Зачёт' },
        ]}
        {...register('type')}
        error={errors.type?.message}
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Сохранение...' : 'Сохранить'}
      </Button>
    </form>
  );
}
