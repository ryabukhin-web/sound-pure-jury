import { NavLink, useLocation  } from 'react-router-dom';
import { cx } from '../../../utils';

const CATEGORIES = [
  { id: 'opera', label: 'опера' },
  { id: 'choral', label: 'ХОРОВЫЕ ПРОИЗВЕДЕНИЯ' },
  { id: 'orchestra', label: 'ОРКЕСТРОВАЯ МУЗЫКА' },
  { id: 'chamber-vocal', label: 'КАМЕРНАЯ ВОКАЛЬНАЯ МУЗЫКА' },
  { id: 'chamber-instrumental-ensemble', label: 'КАМЕРНАЯ ИНСТРУМЕНТАЛЬНАЯ МУЗЫКА, АНСАМБЛЬ' },
  { id: 'chamber-instrumental-solo', label: 'КАМЕРНАЯ ИНСТРУМЕНТАЛЬНАЯ МУЗЫКА, СОЛО' },
  { id: 'restoration', label: 'РЕСТАВРАЦИЯ АРХИВНЫХ АУДИОЗАПИСЕЙ' },
  { id: 'mixed', label: 'СМЕШАННАЯ НОМИНАЦИЯ' },
];

export function AppSidebarMenu({ onNavigate }) {
  const location = useLocation();

  return (
    <nav className="sidebar__menu menu">
      <ul className="menu__list">
        {CATEGORIES.map((cat) => {
          const isActive = location.pathname === `/voting/${cat.id}`;
          return (
            <li key={cat.id} className={cx('menu__item', isActive && 'menu__item_active')}>
              <NavLink to={`/voting/${cat.id}`} className="menu__link" onClick={onNavigate}>
                {cat.label}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
