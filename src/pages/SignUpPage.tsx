import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { signUpSchema } from '../lib/validation';
import { apiFieldErrors } from '../lib/errors';
import AuthLayout, {
  AuthError,
  PasswordInput,
  SubmitButton,
} from '../components/AuthLayout';
import { EmailField, NameField } from '../components/AuthFields';

export default function SignUpPage() {
  const navigate = useNavigate();
  const redirectTo = () => {
    navigate('/dashboard');
    window.scrollTo(0, 0);
  };
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError('');
    const parsed = signUpSchema.safeParse({
      name,
      email,
      password,
      confirm,
    });
    if (!parsed.success) {
      setErrors(apiFieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: { data: { name: parsed.data.name } },
    });
    setLoading(false);
    if (error) {
      setApiError(error.message);
      return;
    }
    if (data.session) {
      redirectTo();
    } else {
      setApiError(
        'Account created! Please check your email to confirm your address, then log in.'
      );
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join thousands rescuing food in your community"
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-4">
          <NameField value={name} onChange={setName} error={errors.name} />
          <EmailField value={email} onChange={setEmail} error={errors.email} />
          <PasswordInput
            value={password}
            onChange={setPassword}
            placeholder="Password (min. 8 characters)"
            error={errors.password}
          />
          <PasswordInput
            value={confirm}
            onChange={setConfirm}
            placeholder="Confirm password"
            error={errors.confirm}
          />
        </div>
        {apiError && (
          <div className="mt-4">
            <AuthError message={apiError} />
          </div>
        )}
        <SubmitButton loading={loading} label="Create Account" />
        <p className="mt-5 flex items-center justify-center gap-2 text-sm text-neutral-600">
          <UserPlus className="h-4 w-4 text-primary-600" />
          Already have an account?
          <a href="#/login" className="font-semibold text-primary-700 hover:underline">
            Log in
          </a>
        </p>
      </form>
    </AuthLayout>
  );
}
