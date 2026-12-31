import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import ApplicationForm from '../components/ApplicationForm';

test('application form renders required fields and validates them', async () => {
  const onSubmit = vi.fn();
  render(<ApplicationForm onSubmit={onSubmit} submitting={false} />);

  expect(screen.getByText(/Company name/)).toBeInTheDocument();
  expect(screen.getByText(/Job role/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Save application' }));

  expect(await screen.findByText('Company name is required')).toBeInTheDocument();
  expect(await screen.findByText('Job role is required')).toBeInTheDocument();
  expect(onSubmit).not.toHaveBeenCalled();
});
