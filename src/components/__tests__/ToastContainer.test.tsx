import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ToastContainer } from '@/components/ToastContainer';
import { useUiStore } from '@/stores/uiStore';

describe('ToastContainer', () => {
  it('renders nothing when no toasts', () => {
    useUiStore.setState({ toasts: [] });
    const { container } = render(<ToastContainer />);
    expect(container.firstChild).toBeNull();
  });

  it('renders toasts', () => {
    useUiStore.setState({
      toasts: [
        { id: '1', message: 'Успех!', type: 'success' },
        { id: '2', message: 'Ошибка!', type: 'error' },
      ],
    });
    render(<ToastContainer />);
    expect(screen.getByText('Успех!')).toBeInTheDocument();
    expect(screen.getByText('Ошибка!')).toBeInTheDocument();
  });
});
