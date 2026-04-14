import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select } from '@/components/Select';

const options = [
  { value: '1', label: 'Option 1' },
  { value: '2', label: 'Option 2' },
];

describe('Select', () => {
  it('renders with label and options', () => {
    render(<Select label="Выбор" options={options} />);
    expect(screen.getByLabelText('Выбор')).toBeInTheDocument();
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
  });

  it('shows error', () => {
    render(<Select label="Выбор" options={options} error="Выберите" />);
    expect(screen.getByText('Выберите')).toBeInTheDocument();
  });

  it('shows placeholder', () => {
    render(
      <Select
        label="Выбор"
        options={options}
        placeholder="Выберите..."
        defaultValue=""
      />,
    );
    expect(screen.getByText('Выберите...')).toBeInTheDocument();
  });

  it('handles selection', async () => {
    render(<Select label="Выбор" options={options} />);
    await userEvent.selectOptions(screen.getByLabelText('Выбор'), '2');
    expect(screen.getByLabelText('Выбор')).toHaveValue('2');
  });
});
