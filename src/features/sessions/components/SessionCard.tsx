import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { formatDateRange, sessionStatus } from '@/lib/dates';
import { statusLabels, statusColors } from '@/lib/constants';
import type { Session } from '@/types';

interface SessionCardProps {
  session: Session;
}

export function SessionCard({ session }: SessionCardProps) {
  const navigate = useNavigate();
  const status = sessionStatus(session.startDate, session.endDate);

  return (
    <Card
      clickable
      onClick={() => navigate(`/sessions/${session.id}`)}
      data-testid={`session-card-${session.id}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-medium text-text">{session.name}</h3>
          <p className="text-sm text-text-muted mt-1">
            {formatDateRange(session.startDate, session.endDate)}
          </p>
        </div>
        <Badge className={statusColors[status]}>{statusLabels[status]}</Badge>
      </div>
    </Card>
  );
}
