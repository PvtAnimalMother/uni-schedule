import { PageShell } from '@/components/PageShell';
import { TeacherForm } from '../components/TeacherForm';
import { useCreateTeacher } from '../hooks/useTeachers';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';

export default function AddTeacherPage() {
  useRequireAuth();
  const create = useCreateTeacher();

  return (
    <PageShell title="Новый преподаватель" backTo="/teachers">
      <TeacherForm
        onSubmit={(data) => create.mutate(data)}
        isPending={create.isPending}
      />
    </PageShell>
  );
}
