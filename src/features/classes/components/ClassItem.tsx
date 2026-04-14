import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/Badge';
import { typeLabels, typeColors, classStatusLabels } from '@/lib/constants';
import type { Class, Subject } from '@/types';

interface ClassItemProps {
  cls: Class;
  subject?: Subject;
}

export function ClassItem({ cls, subject }: ClassItemProps) {
  const navigate = useNavigate();
  const isCancelled = cls.status === 'cancelled';

  return (
    <div
      onClick={() => navigate(`/classes/${cls.id}`)}
      className={`flex items-center gap-3 rounded-lg border border-border p-3 cursor-pointer hover:bg-card-hover transition-colors ${
        isCancelled ? 'opacity-60' : ''
      }`}
      data-testid={`class-item-${cls.id}`}
    >
      <div className="text-sm text-text-muted w-24 shrink-0">
        {cls.startTime}–{cls.endTime}
      </div>
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-medium truncate ${
            isCancelled ? 'line-through text-text-muted' : 'text-text'
          }`}
        >
          {subject?.name ?? 'Предмет'}
        </p>
        <p className="text-xs text-text-muted">{cls.room}</p>
      </div>
      <div className="flex items-center gap-1.5">
        <Badge className={typeColors[cls.type]}>{typeLabels[cls.type]}</Badge>
        {isCancelled && (
          <Badge className="bg-red-500/20 text-red-400">
            {classStatusLabels.cancelled}
          </Badge>
        )}
      </div>
    </div>
  );
}
