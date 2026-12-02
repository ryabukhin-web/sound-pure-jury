import { cx } from '../../utils';

export function AppSidebarButton({ className, icon, onClick, ...rest  }) {
  return (
    <button
      type="button"
      className={cx("sidebar-button", className)}
      onClick={onClick}
      {...rest}
    >
      <span className={cx("sidebar-button__icon", icon)} />
    </button>
  );
}
