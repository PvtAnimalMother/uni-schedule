import { LoginForm } from '../components/LoginForm';

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-text">UniSchedule</h1>
          <p className="text-sm text-text-muted mt-1">
            Вход в систему
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
