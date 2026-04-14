import { useParams } from 'react-router-dom';

export default function RegisterPage() {
  const { token } = useParams<{ token: string }>();

  return (
    <div className="flex min-h-dvh items-center justify-center px-4">
      <div className="w-full max-w-sm text-center">
        <h1 className="text-2xl font-bold text-text mb-4">Регистрация</h1>
        <p className="text-sm text-text-muted">
          Токен приглашения: <span className="text-primary">{token}</span>
        </p>
        <p className="text-sm text-text-muted mt-2">
          Функция регистрации доступна при наличии backend.
        </p>
      </div>
    </div>
  );
}
