import { cx } from "../../utils";

const AppButton = ({ className, type='button', children, ...rest }) => {
  return (
    <button type={type} className={cx("button", className)} {...rest}>
      <span>{children}</span>
    </button>
  );
};

export default AppButton;
