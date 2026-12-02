import { useAuth } from '../../hooks/useAuth';
import { cx } from '../../utils';

const LogoutButton = ({ className }) => {
  const { logout } = useAuth();

  return (
    <button type="button" className={cx("logout", className)} onClick={logout}>
      <span className="logout__text">Выйти</span>
      <span className="logout-icon" />
    </button>
  );
}

export default LogoutButton;
