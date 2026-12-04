import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { loginSchema } from '../lib/validation';
import { apiFieldErrors } from '../lib/errors';
import AuthLayout, {
  AuthError,
  PasswordInput,
  SubmitButton,
} from '../components/AuthLayout';
import { EmailField } from '../components/AuthFields';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError('');
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setErrors(apiFieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });
    setLoading(false);
    if (error) {
      setApiError(
        error.message === 'Invalid login credentials'
          ? 'Incorrect email or password. Please try again.'
          : error.message
      );
      return;
    }
    navigate('/dashboard');
    window.scrollTo(0, 0);
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to manage your food rescues"
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-4">
          <EmailField
            value={email}
            onChange={setEmail}
            error={errors.email}
            placeholder="you@example.com"
          />
          <PasswordInput
            value={password}
            onChange={setPassword}
            placeholder="Password"
            error={errors.password}
          />
        </div>
        {apiError && (
          <div className="mt-4">
            <AuthError message={apiError} />
          </div>
        )}
        <SubmitButton loading={loading} label="Log In" />
        <p className="mt-5 flex items-center justify-center gap-2 text-sm text-neutral-600">
          <LogIn className="h-4 w-4 text-primary-600" />
          New to RescuePlate?
          <Link to="/signup" className="font-semibold text-primary-700 hover:underline">
            Create an account
          </Link>
        </p>
        <Link
          to="/"
          className="mt-3 flex items-center justify-center gap-1.5 text-sm text-neutral-500 hover:text-primary-700"
        >
          <ArrowRight className="h-3.5 w-3.5 rotate-180" />
          Back to home
        </Link>
      </form>
    </AuthLayout>
  );
}
