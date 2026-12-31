import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, test, vi } from 'vitest';
import { LoginPage, RegisterPage } from '../pages/AuthPages';

vi.mock('../hooks/useAuth', () => ({
  default: () => ({
    user: null,
    login: vi.fn(),
    register: vi.fn(),
  }),
}));

test('login form renders email and password fields', () => {
  render(<MemoryRouter><LoginPage /></MemoryRouter>);
  expect(screen.getByRole('button', { name: 'Log in' })).toBeInTheDocument();
  expect(screen.getByText('Welcome back')).toBeInTheDocument();
});

test('registration form validates required fields', async () => {
  render(<MemoryRouter><RegisterPage /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
  expect(await screen.findByText('Full name is required')).toBeInTheDocument();
  expect(await screen.findByText('Email is required')).toBeInTheDocument();
});

test('password confirmation mismatch displays an error', async () => {
  render(<MemoryRouter><RegisterPage /></MemoryRouter>);
  fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Test User' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'StrongPass1' } });
  fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: 'Different1' } });
  fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
  expect(await screen.findByText('Passwords do not match')).toBeInTheDocument();
});
