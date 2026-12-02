import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import AppLogoutButton from '../AppLogoutButton';
import { AppSidebarButton } from '../AppSidebarButton'
import { AppSidebar } from './AppSidebar'
import AppLogo from '../AppLogo';
import AppYearPanel from '../AppYearPanel';
import { cx } from '../../../utils';

export function AppLayout({ children }) {
  const { logout } = useAuth();
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="cabinet">
      <AppLogoutButton />
      {/* <AppSidebarButton className="sidebar-button_open sidebar-button_mobile" icon="burger-icon" onClick={togleSidebar} /> */}

      <AppSidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      <div className="cabinet__page">{children}</div>

      <AppYearPanel />
      <div className="back back_cabinet" />
    </div>
  );
}
