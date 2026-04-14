import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { formatDate, getWeekdayShort, isToday } from '@/lib/dates';
import { Badge } from '@/components/Badge';
import { typeLabels, typeColors, classStatusLabels } from '@/lib/constants';
import type { Class, Subject } from '@/types';

interface CalendarDayProps {
  date: string;
  classes: Class[];
  subjects: Subject[];
  sessionId: string;
}

export function CalendarDay({
  date,
  classes,
  subjects,
  sessionId,
}: CalendarDayProps) {
  const navigate = useNavigate();
  const today = isToday(date);
  const sorted = [...classes].sort((a, b) =>
    a.startTime.localeCompare(b.startTime),
  );

  return (
    <div
      className={`rounded-lg border p-3 ${
        today ? 'border-primary bg-primary/5' : 'border-border'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-text">
            {formatDate(date)}
          </span>
          <span className="text-xs text-text-muted">
            {getWeekdayShort(date)}
          </span>
          {today && (
            <Badge className="bg-primary/20 text-primary">Сегодня</Badge>
          )}
        </div>
        <button
          onClick={() =>
            navigate(`/sessions/${sessionId}/classes/new?date=${date}`)
          }
          className="text-text-muted hover:text-primary transition-colors"
          aria-label={`Добавить пару на ${date}`}
        >
          <Plus size={16} />
        </button>
      </div>

      {sorted.length === 0 ? (
        <p className="text-xs text-text-muted">Нет пар</p>
      ) : (
        <div className="flex flex-col gap-1.5">
          {sorted.map((cls) => {
            const subject = subjects.find((s) => s.id === cls.subjectId);
            const isCancelled = cls.status === 'cancelled';
            return (
              <div
                key={cls.id}
                onClick={() => navigate(`/classes/${cls.id}`)}
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 cursor-pointer transition-colors hover:bg-card-hover ${
                  isCancelled ? 'opacity-60' : ''
                }`}
              >
                <span className="text-xs text-text-muted w-20 shrink-0">
                  {cls.startTime}–{cls.endTime}
                </span>
                <span
                  className={`text-sm flex-1 truncate ${
                    isCancelled ? 'line-through text-text-muted' : 'text-text'
                  }`}
                >
                  {subject?.name ?? 'Предмет'}
                </span>
                <Badge className={typeColors[cls.type]}>
                  {typeLabels[cls.type]}
                </Badge>
                {isCancelled && (
                  <Badge className="bg-red-500/20 text-red-400">
                    {classStatusLabels.cancelled}
                  </Badge>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
