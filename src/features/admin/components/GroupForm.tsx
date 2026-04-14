import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { groupSchema, type GroupFormData } from '@/lib/validators';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';

interface GroupFormProps {
  onSubmit: (data: GroupFormData) => void;
  isPending?: boolean;
}

export function GroupForm({ onSubmit, isPending }: GroupFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GroupFormData>({
    resolver: zodResolver(groupSchema),
  });

  const handleFormSubmit = (data: GroupFormData) => {
    onSubmit(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="flex items-end gap-3"
    >
      <div className="flex-1">
        <Input
          label="Название группы"
          {...register('name')}
          error={errors.name?.message}
          placeholder="ИС-23"
        />
      </div>
      <Button type="submit" size="md" disabled={isPending}>
        {isPending ? 'Создание...' : 'Создать'}
      </Button>
    </form>
  );
}
