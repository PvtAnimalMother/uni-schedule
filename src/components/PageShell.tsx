import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PageShellProps {
  title: string;
  backTo?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export function PageShell({ title, backTo, actions, children }: PageShellProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-dvh pb-20">
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-bg/80 backdrop-blur-sm px-4 py-3">
        {backTo && (
          <button
            onClick={() => navigate(backTo)}
            className="text-text-muted hover:text-text transition-colors"
            aria-label="Назад"
          >
            <ArrowLeft size={20} />
          </button>
        )}
        <h1 className="text-lg font-semibold text-text flex-1 truncate">
          {title}
        </h1>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </header>
      <main className="flex-1 px-4 py-4">{children}</main>
    </div>
  );
}
