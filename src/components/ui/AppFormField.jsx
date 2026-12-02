import { cx } from "../../utils";

const AppFormField = ({ label, id, error, className, ...inputProps }) => {
  return (
    <label className="form__lable" htmlFor={id}>
      <span className="form__text">{label}</span>
      <input
        id={id}
        className={cx('form__input', className)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && <span id={`${id}-error`} className="from__error">{error}</span>}
    </label>
  );
}

export default AppFormField;
