import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface Option {
  label: string
  value: string
  disabled?: boolean
}

export interface OptionGroup {
  label: string
  options: Option[]
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  helperText?: string
  options?: (Option | OptionGroup)[]
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helperText, id, options = [], children, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="space-y-1.5 w-full">
        {label && (
          <label htmlFor={selectId} className="block text-sm font-medium text-[var(--foreground)]">
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={cn(
            'flex h-11 w-full rounded-lg border border-[var(--input)] bg-[var(--background)] px-4 py-2 text-sm transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined}
          {...props}
        >
          {children || options.map((opt, i) => {
            if ('options' in opt) {
              return (
                <optgroup key={i} label={opt.label}>
                  {opt.options.map((subOpt, j) => (
                    <option key={j} value={subOpt.value} disabled={subOpt.disabled}>
                      {subOpt.label}
                    </option>
                  ))}
                </optgroup>
              )
            }
            return (
              <option key={i} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            )
          })}
        </select>
        {error && (
          <p id={`${selectId}-error`} className="text-sm text-red-500" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${selectId}-helper`} className="text-sm text-[var(--muted-foreground)]">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)
Select.displayName = 'Select'

export { Select, type SelectProps }
