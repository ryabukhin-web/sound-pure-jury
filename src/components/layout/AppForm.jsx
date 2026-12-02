import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import AppButton from '../ui/AppButton';
import AppFormField from '../ui/AppFormField';
import { cx } from '../../utils';

const AppForm = ({ className }) => {
  const { login } = useAuth();
  const [loginValue, setLoginValue] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await login({ login: loginValue, password});
    } catch (err) {
      setError(err.message ?? 'Не удалось войти');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cx('form', className)}>
      <AppFormField
        label="Логин"
        id="login"
        name="login"
        type="text"
        autoComplete="username"
        value={loginValue}
        onChange={(e) => setLoginValue(e.target.value)}
        required
      />
      <AppFormField
        label="Пароль"
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && (
        <div className="form__error" role="alert">{error}</div>
      )}
      <div className="form__button">
        <AppButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Вход…' : 'Войти'}
        </AppButton>
      </div>
    </form>
  );
};

export default AppForm;
