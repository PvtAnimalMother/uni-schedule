import { useNavigate } from 'react-router-dom';
import { Plus, GraduationCap } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { Button } from '@/components/Button';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';
import { BottomNav } from '@/components/BottomNav';
import { TeacherCard } from '../components/TeacherCard';
import { useTeachers } from '../hooks/useTeachers';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';

export default function TeachersPage() {
  useRequireAuth();
  const navigate = useNavigate();
  const { data: teachers, isLoading } = useTeachers();

  return (
    <>
      <PageShell
        title="Преподаватели"
        actions={
          <Button size="sm" onClick={() => navigate('/teachers/new')}>
            <Plus size={16} className="mr-1" />
            Добавить
          </Button>
        }
      >
        {isLoading ? (
          <LoadingSpinner />
        ) : !teachers?.length ? (
          <EmptyState icon={GraduationCap} text="Нет преподавателей" />
        ) : (
          <div className="flex flex-col gap-3">
            {teachers.map((t) => (
              <TeacherCard key={t.id} teacher={t} />
            ))}
          </div>
        )}
      </PageShell>
      <BottomNav />
    </>
  );
}
