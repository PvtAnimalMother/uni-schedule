import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Inbox } from 'lucide-react';
import { EmptyState } from '@/components/EmptyState';

describe('EmptyState', () => {
  it('renders text', () => {
    render(<EmptyState icon={Inbox} text="Нет данных" />);
    expect(screen.getByText('Нет данных')).toBeInTheDocument();
  });
});
