import type { User } from '@/types';

interface LoginResponse {
  accessToken: string;
  user: User;
}

export async function loginApi(
  login: string,
  password: string,
): Promise<LoginResponse> {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ login, password }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(
      (error as { message?: string }).message || 'Ошибка авторизации',
    );
  }

  return response.json();
}
