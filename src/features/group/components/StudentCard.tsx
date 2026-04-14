import { Card } from '@/components/Card';
import { Mail } from 'lucide-react';
import type { User } from '@/types';

interface StudentCardProps {
  student: User;
}

export function StudentCard({ student }: StudentCardProps) {
  return (
    <Card data-testid={`student-card-${student.id}`}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-text">{student.name}</h3>
          <p className="text-sm text-text-muted">{student.login}</p>
        </div>
        <a
          href={`mailto:${student.contact}`}
          className="text-text-muted hover:text-primary transition-colors"
          aria-label={`Написать ${student.name}`}
        >
          <Mail size={18} />
        </a>
      </div>
    </Card>
  );
}
