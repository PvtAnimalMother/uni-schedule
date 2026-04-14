import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Building2 } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/Button';
import { GroupCard } from '../components/GroupCard';
import { GroupForm } from '../components/GroupForm';
import { getGroups, createGroup } from '@/api/admin';
import { useRequireAuth } from '@/features/auth/hooks/useRequireAuth';
import { useLogout } from '@/features/auth/hooks/useAuth';
import { useUiStore } from '@/stores/uiStore';
import { LogOut } from 'lucide-react';

export default function AdminPage() {
  useRequireAuth(true);
  const logout = useLogout();
  const qc = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);
  const { data: groups, isLoading } = useQuery({
    queryKey: ['admin-groups'],
    queryFn: getGroups,
  });

  const create = useMutation({
    mutationFn: (name: string) => createGroup(name),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-groups'] });
      addToast('Группа создана', 'success');
    },
    onError: (err: Error) => addToast(err.message, 'error'),
  });

  return (
    <PageShell
      title="Администрирование"
      actions={
        <Button size="sm" variant="ghost" onClick={logout}>
          <LogOut size={16} className="mr-1" />
          Выйти
        </Button>
      }
    >
      <div className="flex flex-col gap-6">
        <GroupForm
          onSubmit={(data) => create.mutate(data.name)}
          isPending={create.isPending}
        />

        <div>
          <h2 className="text-base font-semibold text-text mb-3">Группы</h2>
          {isLoading ? (
            <LoadingSpinner />
          ) : !groups?.length ? (
            <EmptyState icon={Building2} text="Нет групп" />
          ) : (
            <div className="flex flex-col gap-3">
              {groups.map((g) => (
                <GroupCard key={g.id} group={g} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
