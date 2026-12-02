import { cx } from '../../../utils';
import AppLogo from '../AppLogo';
import { AppSidebarMenu } from './AppSidebarMenu';
import { AppSidebarButton } from '../AppSidebarButton';


export function AppSidebar({ isOpen, onClose }) {
  return (
    <aside className={cx('cabinet__sidebar', 'sidebar', isOpen && 'sidebar_open')} id="sidebar">
      <div className="sidebar__wrapper">
        {/* <AppSidebarButton className="sidebar-button_close sidebar-button_mobile" ariaLabel="Закрыть меню" icon="close-icon" onClick={togleSidebar} /> */}

        <div className="sidebar__logo">
          <AppLogo />
        </div>

        <AppSidebarMenu onNavigate={onClose} />
      </div>
    </aside>
  );
}
