import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { SubjectCard } from '../components/SubjectCard';

describe('SubjectCard', () => {
  it('renders subject name', () => {
    renderWithProviders(
      <SubjectCard
        subject={{
          id: 'subject-001',
          groupId: 'group-001',
          teacherId: 'teacher-001',
          name: 'Математический анализ',
        }}
      />,
    );
    expect(screen.getByText('Математический анализ')).toBeInTheDocument();
  });

  it('renders teacher name when provided', () => {
    renderWithProviders(
      <SubjectCard
        subject={{
          id: 'subject-001',
          groupId: 'group-001',
          teacherId: 'teacher-001',
          name: 'Математический анализ',
        }}
        teacher={{
          id: 'teacher-001',
          groupId: 'group-001',
          name: 'Белов Андрей Викторович',
          contact: 'belov@uni.edu',
        }}
      />,
    );
    expect(screen.getByText('Белов Андрей Викторович')).toBeInTheDocument();
  });
});
