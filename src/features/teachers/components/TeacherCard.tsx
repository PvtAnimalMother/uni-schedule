import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/Card';
import type { Teacher } from '@/types';

interface TeacherCardProps {
  teacher: Teacher;
}

export function TeacherCard({ teacher }: TeacherCardProps) {
  const navigate = useNavigate();

  return (
    <Card
      clickable
      onClick={() => navigate(`/teachers/${teacher.id}`)}
      data-testid={`teacher-card-${teacher.id}`}
    >
      <h3 className="font-medium text-text">{teacher.name}</h3>
      <p className="text-sm text-text-muted mt-1">{teacher.contact}</p>
    </Card>
  );
}
