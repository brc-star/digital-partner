import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'default' | 'muted' | 'dark'
}

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          'py-16 md:py-24',
          variant === 'default' && 'bg-[var(--background)]',
          variant === 'muted' && 'bg-[var(--muted)]',
          variant === 'dark' && 'bg-[var(--color-brand-900)] text-white',
          className
        )}
        {...props}
      />
    )
  }
)
Section.displayName = 'Section'

export { Section, type SectionProps }
