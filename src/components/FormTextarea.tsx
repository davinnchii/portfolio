'use client';

interface FormTextareaProps {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onFocus: () => void;
  onBlur: () => void;
  placeholder: string;
  label: string;
  isActive: boolean;
  error?: string;
  rows?: number;
}

export default function FormTextarea({
  id,
  name,
  value,
  onChange,
  onFocus,
  onBlur,
  placeholder,
  label,
  isActive,
  error,
  rows = 5,
}: FormTextareaProps) {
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
          <textarea
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            onFocus={onFocus}
            onBlur={onBlur}
            rows={rows}
            className={`w-full px-4 py-3 sm:py-4 bg-bg-card/80 border-2 rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none transition-all duration-300 resize-none shadow-sm hover:shadow-md body-text ${
              error
                ? 'border-red-500 focus:border-red-500'
                : 'border-border-secondary focus:border-accent-primary'
            }`}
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

