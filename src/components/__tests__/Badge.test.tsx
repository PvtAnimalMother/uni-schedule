import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from '@/components/Badge';

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>Текущая</Badge>);
    expect(screen.getByText('Текущая')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<Badge className="bg-green-500">Active</Badge>);
    expect(screen.getByText('Active').className).toContain('bg-green-500');
  });
});
