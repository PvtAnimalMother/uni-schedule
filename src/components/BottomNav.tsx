import { useLocation, useNavigate } from 'react-router-dom';
import { CalendarDays, BookOpen, GraduationCap, Users } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useOnline } from '@/hooks/useOffline';
import { UserMenu } from './UserMenu';

const tabs = [
  { path: '/sessions', label: 'Сессии', icon: CalendarDays },
  { path: '/subjects', label: 'Предметы', icon: BookOpen },
  { path: '/teachers', label: 'Преподы', icon: GraduationCap },
  { path: '/group', label: 'Группа', icon: Users },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const isOnline = useOnline();

  if (!user) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card">
      {!isOnline && (
        <div className="bg-warning/20 text-warning text-xs text-center py-1">
          Офлайн
        </div>
      )}
      <div className="flex items-center justify-around px-2 py-2 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const isActive = location.pathname.startsWith(tab.path);
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 text-xs transition-colors ${
                isActive ? 'text-primary' : 'text-text-muted hover:text-text'
              }`}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
            </button>
          );
        })}
        <UserMenu />
      </div>
    </nav>
  );
}
