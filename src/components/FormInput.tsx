'use client';

import { IconType } from 'react-icons';

interface FormInputProps {
  id: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus: () => void;
  onBlur: () => void;
  placeholder: string;
  label: string;
  icon?: IconType;
  isActive: boolean;
  error?: string;
}

export default function FormInput({
  id,
  name,
  type = 'text',
  value,
  onChange,
  onFocus,
  onBlur,
  placeholder,
  label,
  icon: Icon,
  isActive,
  error,
}: FormInputProps) {
  return (
    <div className="relative group">
      <div className="absolute inset-0 bg-accent-medium rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative">
        <label
          htmlFor={id}
          className={`block mb-2 body-sm font-medium transition-colors duration-200 ${
            isActive ? 'text-accent-hover' : 'text-text-secondary'
          }`}
        >
          {label}
        </label>
        <div className="relative">
          {Icon && (
            <Icon
              className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none z-10 transition-colors duration-300 ${
                error
                  ? 'text-red-500'
                  : isActive
                  ? 'text-accent-primary'
                  : 'text-text-muted'
              }`}
            />
          )}
          <input
            type={type}
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            onFocus={onFocus}
            onBlur={onBlur}
            className={`w-full pr-4 py-3 sm:py-4 bg-bg-card/80 border-2 rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none transition-all duration-300 shadow-sm hover:shadow-md body-text ${
              error
                ? 'border-red-500 focus:border-red-500'
                : 'border-border-secondary focus:border-accent-primary'
            } ${Icon ? 'pl-10 sm:pl-12' : 'pl-4'}`}
            placeholder={placeholder}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
          />
        </div>
        {error && (
          <p id={`${id}-error`} role="alert" className="mt-2 body-sm text-red-600 dark:text-red-400 animate-[fadeInUp_0.3s_ease-out]">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

