import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { GroupCard } from '../components/GroupCard';

describe('GroupCard', () => {
  it('renders group name', () => {
    renderWithProviders(<GroupCard group={{ id: 'g1', name: 'ИС-21' }} />);
    expect(screen.getByText('ИС-21')).toBeInTheDocument();
  });
});
