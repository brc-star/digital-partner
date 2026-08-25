import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
  showCount?: boolean
  maxLength?: number
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, id, showCount, maxLength, value, defaultValue, onChange, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
    const currentLength = typeof value === 'string' 
      ? value.length 
      : (typeof defaultValue === 'string' ? defaultValue.length : 0);

    return (
      <div className="space-y-1.5 w-full">
        {label && (
          <div className="flex justify-between items-center">
            <label htmlFor={inputId} className="block text-sm font-medium text-[var(--foreground)]">
              {label}
            </label>
            {showCount && maxLength && (
              <span className="text-xs text-[var(--muted-foreground)]">
                {currentLength}/{maxLength}
              </span>
            )}
          </div>
        )}
        <textarea
          ref={ref}
          id={inputId}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          className={cn(
            'flex min-h-[80px] w-full rounded-lg border border-[var(--input)] bg-[var(--background)] px-4 py-2 text-sm transition-colors',
            'placeholder:text-[var(--muted-foreground)]',
            'focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="text-sm text-red-500" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="text-sm text-[var(--muted-foreground)]">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)
Textarea.displayName = 'Textarea'

export { Textarea, type TextareaProps }
