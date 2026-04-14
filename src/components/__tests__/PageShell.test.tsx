import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/utils';
import { PageShell } from '@/components/PageShell';

describe('PageShell', () => {
  it('renders title', () => {
    renderWithProviders(<PageShell title="Сессии">Content</PageShell>);
    expect(screen.getByText('Сессии')).toBeInTheDocument();
  });

  it('renders back button when backTo is set', () => {
    renderWithProviders(
      <PageShell title="Детали" backTo="/sessions">
        Content
      </PageShell>,
    );
    expect(screen.getByLabelText('Назад')).toBeInTheDocument();
  });

  it('renders children', () => {
    renderWithProviders(
      <PageShell title="Test">
        <div>Main Content</div>
      </PageShell>,
    );
    expect(screen.getByText('Main Content')).toBeInTheDocument();
  });

  it('renders actions', () => {
    renderWithProviders(
      <PageShell title="Test" actions={<button>Add</button>}>
        Content
      </PageShell>,
    );
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
  });
});
