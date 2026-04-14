import { useQuery } from '@tanstack/react-query';
import { PageShell } from '@/components/PageShell';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { SubjectForm } from '../components/SubjectForm';
import { useCreateSubject } from '../hooks/useSubjects';
import { getTeachers } from '@/api/teachers';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';

export default function AddSubjectPage() {
  useRequireAuth();
  const { data: teachers, isLoading } = useQuery({
    queryKey: ['teachers'],
    queryFn: getTeachers,
  });
  const create = useCreateSubject();

  if (isLoading) return <LoadingSpinner />;

  return (
    <PageShell title="Новый предмет" backTo="/subjects">
      <SubjectForm
        teachers={teachers ?? []}
        onSubmit={(data) => create.mutate(data)}
        isPending={create.isPending}
      />
    </PageShell>
  );
}
