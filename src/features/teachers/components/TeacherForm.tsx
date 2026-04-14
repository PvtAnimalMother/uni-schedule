import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { teacherSchema, type TeacherFormData } from '@/lib/validators';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';

interface TeacherFormProps {
  defaultValues?: TeacherFormData;
  onSubmit: (data: TeacherFormData) => void;
  isPending?: boolean;
}

export function TeacherForm({
  defaultValues,
  onSubmit,
  isPending,
}: TeacherFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TeacherFormData>({
    resolver: zodResolver(teacherSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="ФИО"
        {...register('name')}
        error={errors.name?.message}
        placeholder="Иванов Иван Иванович"
      />
      <Input
        label="Контакт"
        {...register('contact')}
        error={errors.contact?.message}
        placeholder="ivanov@uni.edu"
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Сохранение...' : 'Сохранить'}
      </Button>
    </form>
  );
}
