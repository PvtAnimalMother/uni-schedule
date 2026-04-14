import { useNavigate } from 'react-router-dom';
import { Plus, CalendarDays } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { Button } from '@/components/Button';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';
import { BottomNav } from '@/components/BottomNav';
import { SessionCard } from '../components/SessionCard';
import { useSessions } from '../hooks/useSessions';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';

export default function SessionsPage() {
  useRequireAuth();
  const navigate = useNavigate();
  const { data: sessions, isLoading } = useSessions();

  return (
    <>
      <PageShell
        title="Сессии"
        actions={
          <Button size="sm" onClick={() => navigate('/sessions/new')}>
            <Plus size={16} className="mr-1" />
            Создать
          </Button>
        }
      >
        {isLoading ? (
          <LoadingSpinner />
        ) : !sessions?.length ? (
          <EmptyState icon={CalendarDays} text="Нет сессий" />
        ) : (
          <div className="flex flex-col gap-3">
            {sessions.map((s) => (
              <SessionCard key={s.id} session={s} />
            ))}
          </div>
        )}
      </PageShell>
      <BottomNav />
    </>
  );
}
