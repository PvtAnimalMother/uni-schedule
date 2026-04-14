import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginFormData } from '@/lib/validators';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { useLogin } from '../hooks/useAuth';

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const login = useLogin();

  const onSubmit = (data: LoginFormData) => {
    login.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Логин"
        {...register('login')}
        error={errors.login?.message}
        autoComplete="username"
      />
      <Input
        label="Пароль"
        type="password"
        {...register('password')}
        error={errors.password?.message}
        autoComplete="current-password"
      />
      <Button type="submit" disabled={login.isPending}>
        {login.isPending ? 'Вход...' : 'Войти'}
      </Button>
      {login.isError && (
        <p className="text-sm text-danger text-center">{login.error.message}</p>
      )}
    </form>
  );
}
