import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { PageShell } from '@/components/PageShell';
import { Card } from '@/components/Card';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { SubjectCard } from '@/features/subjects/components/SubjectCard';
import { useTeacher } from '../hooks/useTeachers';
import { getSubjects } from '@/api/subjects';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';

export default function TeacherPage() {
  useRequireAuth();
  const { id } = useParams<{ id: string }>();
  const { data: teacher, isLoading } = useTeacher(id!);
  const { data: subjects } = useQuery({
    queryKey: ['subjects'],
    queryFn: getSubjects,
  });

  if (isLoading) return <LoadingSpinner />;
  if (!teacher) return null;

  const teacherSubjects = subjects?.filter((s) => s.teacherId === teacher.id);

  return (
    <PageShell title={teacher.name} backTo="/teachers">
      <div className="flex flex-col gap-4">
        <Card>
          <h3 className="font-medium text-text">{teacher.name}</h3>
          <p className="text-sm text-text-muted mt-1">{teacher.contact}</p>
        </Card>

        <div>
          <h2 className="text-base font-semibold text-text mb-3">Предметы</h2>
          <div className="flex flex-col gap-2">
            {teacherSubjects?.length ? (
              teacherSubjects.map((s) => (
                <SubjectCard key={s.id} subject={s} teacher={teacher} />
              ))
            ) : (
              <p className="text-sm text-text-muted">Нет предметов</p>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
