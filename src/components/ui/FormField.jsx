import React from 'react';

export const FormField = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  options = [],
  rows = 4,
  required = false,
}) => {
  const isSelect = type === 'select';
  const isTextarea = type === 'textarea';

  const baseInputStyles = `w-full bg-surface border ${
    error ? 'border-error focus:ring-error' : 'border-outline-variant focus:ring-primary focus:border-primary'
  } rounded-lg px-4 py-3 focus:ring-2 outline-none transition-all text-on-surface placeholder:text-on-surface-variant/50`;

  return (
    <div className="space-y-2 text-left">
      <label htmlFor={name} className="font-label-md text-label-md text-on-surface block">
        {label} {required && <span className="text-error">*</span>}
      </label>

      {isSelect ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={baseInputStyles}
        >
          {options.map((opt, idx) => (
            <option key={idx} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : isTextarea ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={baseInputStyles}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={baseInputStyles}
          maxLength={type === 'tel' ? 11 : undefined}
          inputMode={type === 'tel' ? 'numeric' : undefined}
        />
      )}

      {error && (
        <p className="text-error text-caption flex items-center gap-1 font-medium mt-1">
          <span className="material-symbols-outlined text-[15px]">error</span>
          {error}
        </p>
      )}
    </div>
  );
};
