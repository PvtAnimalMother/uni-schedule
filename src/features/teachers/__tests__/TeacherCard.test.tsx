import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { TeacherCard } from '../components/TeacherCard';

describe('TeacherCard', () => {
  it('renders teacher name and contact', () => {
    renderWithProviders(
      <TeacherCard
        teacher={{
          id: 'teacher-001',
          groupId: 'group-001',
          name: 'Белов Андрей Викторович',
          contact: 'belov@uni.edu',
        }}
      />,
    );
    expect(screen.getByText('Белов Андрей Викторович')).toBeInTheDocument();
    expect(screen.getByText('belov@uni.edu')).toBeInTheDocument();
  });
});
