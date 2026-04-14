import { LogOut } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useLogout } from '@/features/auth/hooks/useAuth';

export function UserMenu() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();

  if (!user) return null;

  return (
    <button
      onClick={logout}
      className="flex items-center gap-1.5 text-text-muted hover:text-text transition-colors text-xs"
      title="Выйти"
    >
      <span className="hidden sm:inline truncate max-w-[120px]">
        {user.name.split(' ')[0]}
      </span>
      <LogOut size={16} />
    </button>
  );
}
