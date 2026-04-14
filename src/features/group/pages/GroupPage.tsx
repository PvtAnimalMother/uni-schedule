import { useState } from 'react';
import { UserPlus, Users } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { Button } from '@/components/Button';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';
import { BottomNav } from '@/components/BottomNav';
import { StudentCard } from '../components/StudentCard';
import { InviteModal } from '../components/InviteModal';
import { useStudents } from '../hooks/useStudents';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';

export default function GroupPage() {
  useRequireAuth();
  const [inviteOpen, setInviteOpen] = useState(false);
  const { data: students, isLoading } = useStudents();

  return (
    <>
      <PageShell
        title="Группа"
        actions={
          <Button size="sm" onClick={() => setInviteOpen(true)}>
            <UserPlus size={16} className="mr-1" />
            Пригласить
          </Button>
        }
      >
        {isLoading ? (
          <LoadingSpinner />
        ) : !students?.length ? (
          <EmptyState icon={Users} text="Нет студентов" />
        ) : (
          <div className="flex flex-col gap-3">
            {students.map((s) => (
              <StudentCard key={s.id} student={s} />
            ))}
          </div>
        )}
      </PageShell>
      <InviteModal open={inviteOpen} onClose={() => setInviteOpen(false)} />
      <BottomNav />
    </>
  );
}
