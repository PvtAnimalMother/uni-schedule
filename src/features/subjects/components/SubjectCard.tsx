import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/Card';
import type { Subject, Teacher } from '@/types';

interface SubjectCardProps {
  subject: Subject;
  teacher?: Teacher;
}

export function SubjectCard({ subject, teacher }: SubjectCardProps) {
  const navigate = useNavigate();

  return (
    <Card
      clickable
      onClick={() => navigate(`/subjects/${subject.id}`)}
      data-testid={`subject-card-${subject.id}`}
    >
      <h3 className="font-medium text-text">{subject.name}</h3>
      {teacher && (
        <p className="text-sm text-text-muted mt-1">{teacher.name}</p>
      )}
    </Card>
  );
}
