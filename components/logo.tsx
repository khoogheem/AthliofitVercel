import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function Logo({ className, size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl'
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="relative">
        <span className={cn('font-bold tracking-tight', sizeClasses[size])}>
          <span className="text-primary">Athlio</span>
          <span className="text-foreground">Fit</span>
        </span>
      </div>
    </div>
  )
}
