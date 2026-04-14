import { Card } from '@/components/Card';
import type { Group } from '@/types';

interface GroupCardProps {
  group: Group;
}

export function GroupCard({ group }: GroupCardProps) {
  return (
    <Card data-testid={`group-card-${group.id}`}>
      <h3 className="font-medium text-text">{group.name}</h3>
    </Card>
  );
}
