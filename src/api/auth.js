import { request } from './client';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

async function mockLogin({ login, password} ) {
  await new Promise((r) => setTimeout(r, 500));
  if (!login || !password) throw new Error('Заполните пароль');
  if( login !== 'admin' || password !== 'admin' ) {
    throw new Error('Неверный логин или пароль');
  }
  return { token: 'fake-token', user: { name: login } };
}

export const  authApi = {
  login: (credentials) =>
    USE_MOCK
      ? mockLogin(credentials)
      : request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),

  me: () =>
    USE_MOCK
      ? Promise.resolve({ name: 'admin' })
      : request('/auth/me'),

  logout: () =>
    USE_MOCK
      ? Promise.resolve()
      : request('/auth/logout', { method: 'POST' }),
};
