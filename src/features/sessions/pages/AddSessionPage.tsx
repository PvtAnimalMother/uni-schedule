import { PageShell } from '@/components/PageShell';
import { SessionForm } from '../components/SessionForm';
import { useCreateSession } from '../hooks/useSessions';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';

export default function AddSessionPage() {
  useRequireAuth();
  const create = useCreateSession();

  return (
    <PageShell title="Новая сессия" backTo="/sessions">
      <SessionForm onSubmit={(data) => create.mutate(data)} isPending={create.isPending} />
    </PageShell>
  );
}
