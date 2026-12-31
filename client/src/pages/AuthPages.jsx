import { useForm } from 'react-hook-form';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import useAuth from '../hooks/useAuth';
import ErrorMessage from '../components/ErrorMessage';

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <AuthCard title="Welcome back">
      <form onSubmit={handleSubmit(async (values) => {
        try { await login(values); navigate('/dashboard', { replace: true }); }
        catch (error) { setLoginError(error.response?.data?.message || 'Login failed'); }
      })}>
        <label>Email<input type="email" {...register('email', { required: 'Email is required' })} /></label>
        {errors.email && <span className="field-error">{errors.email.message}</span>}
        <label>Password<input type="password" {...register('password', { required: 'Password is required' })} /></label>
        {errors.password && <span className="field-error">{errors.password.message}</span>}
        <ErrorMessage message={loginError} />
        <button className="button" disabled={isSubmitting}>Log in</button>
      </form>
      <p>New to ApplyTrack? <Link to="/register">Create an account</Link></p>
    </AuthCard>
  );
}

export function RegisterPage() {
  const { user, register: registerUser } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm();
  if (user) return <Navigate to="/dashboard" replace />;

  const submit = async (values) => {
    if (values.password !== values.confirmPassword) {
      setError('confirmPassword', { message: 'Passwords do not match' });
      return;
    }
    try {
      await registerUser(values);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setError('root', { message: error.response?.data?.message || 'Registration failed' });
    }
  };

  return (
    <AuthCard title="Create your account">
      <form onSubmit={handleSubmit(submit)}>
        <label>Full name<input {...register('name', { required: 'Full name is required' })} /></label>
        {errors.name && <span className="field-error">{errors.name.message}</span>}
        <label>Email<input type="email" {...register('email', { required: 'Email is required' })} /></label>
        {errors.email && <span className="field-error">{errors.email.message}</span>}
        <label>Password<input type="password" {...register('password', {
          required: 'Password is required',
          minLength: { value: 8, message: 'Use at least 8 characters' },
          validate: (value) =>
            (/[A-Z]/.test(value) && /[a-z]/.test(value) && /[0-9]/.test(value))
            || 'Use uppercase, lowercase and a number',
        })} /></label>
        {errors.password && <span className="field-error">{errors.password.message}</span>}
        <label>Confirm password<input type="password" {...register('confirmPassword', { required: 'Please confirm your password' })} /></label>
        {errors.confirmPassword && <span className="field-error">{errors.confirmPassword.message}</span>}
        {errors.root && <ErrorMessage message={errors.root.message} />}
        <button className="button" disabled={isSubmitting}>Create account</button>
      </form>
      <p>Already have an account? <Link to="/login">Log in</Link></p>
    </AuthCard>
  );
}

function AuthCard({ title, children }) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link className="brand" to="/">ApplyTrack</Link>
        <h1>{title}</h1>
        {children}
      </section>
    </main>
  );
}
