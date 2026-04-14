import { useNavigate } from 'react-router-dom';
import { Plus, BookOpen } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { PageShell } from '@/components/PageShell';
import { Button } from '@/components/Button';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';
import { BottomNav } from '@/components/BottomNav';
import { SubjectCard } from '../components/SubjectCard';
import { useSubjects } from '../hooks/useSubjects';
import { getTeachers } from '@/api/teachers';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';

export default function SubjectsPage() {
  useRequireAuth();
  const navigate = useNavigate();
  const { data: subjects, isLoading } = useSubjects();
  const { data: teachers } = useQuery({
    queryKey: ['teachers'],
    queryFn: getTeachers,
  });

  return (
    <>
      <PageShell
        title="Предметы"
        actions={
          <Button size="sm" onClick={() => navigate('/subjects/new')}>
            <Plus size={16} className="mr-1" />
            Создать
          </Button>
        }
      >
        {isLoading ? (
          <LoadingSpinner />
        ) : !subjects?.length ? (
          <EmptyState icon={BookOpen} text="Нет предметов" />
        ) : (
          <div className="flex flex-col gap-3">
            {subjects.map((s) => (
              <SubjectCard
                key={s.id}
                subject={s}
                teacher={teachers?.find((t) => t.id === s.teacherId)}
              />
            ))}
          </div>
        )}
      </PageShell>
      <BottomNav />
    </>
  );
}
