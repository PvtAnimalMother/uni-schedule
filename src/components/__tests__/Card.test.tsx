import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Card } from '@/components/Card';

describe('Card', () => {
  it('renders children', () => {
    render(<Card>Content</Card>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('applies hover class when clickable', () => {
    render(<Card clickable>Clickable</Card>);
    expect(screen.getByText('Clickable').className).toContain('cursor-pointer');
  });

  it('handles click when clickable', async () => {
    const onClick = vi.fn();
    render(
      <Card clickable onClick={onClick}>
        Click me
      </Card>,
    );
    await userEvent.click(screen.getByText('Click me'));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
