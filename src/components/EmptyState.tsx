import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  text: string;
}

export function EmptyState({ icon: Icon, text }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-text-muted">
      <Icon size={48} className="mb-4 opacity-50" />
      <p className="text-sm">{text}</p>
    </div>
  );
}
