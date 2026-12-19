function FormField({ id, label, error, helper, required = true, children }) {
  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">
        {label} {required && <span className="form-required">*</span>}
      </label>

      {children}

      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : (
        helper && <p className="form-helper">{helper}</p>
      )}
    </div>
  );
}

export default FormField;
