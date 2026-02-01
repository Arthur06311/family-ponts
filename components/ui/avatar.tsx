import * as React from 'react'
import { cn } from '@/lib/utils'
import { getInitials } from '@/lib/utils'

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string | null
  name: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const sizeClasses = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, name, size = 'md', ...props }, ref) => {
    const [hasError, setHasError] = React.useState(false)
    const initials = getInitials(name)

    if (src && !hasError) {
      return (
        <div
          ref={ref}
          className={cn(
            'relative overflow-hidden rounded-full bg-muted',
            sizeClasses[size],
            className
          )}
          {...props}
        >
          <img
            src={src}
            alt={name}
            className="h-full w-full object-cover"
            onError={() => setHasError(true)}
          />
        </div>
      )
    }

    // Cores baseadas no nome para fallback consistente
    const colors = [
      'bg-emerald-500',
      'bg-violet-500',
      'bg-amber-500',
      'bg-rose-500',
      'bg-sky-500',
      'bg-lime-500',
      'bg-fuchsia-500',
      'bg-orange-500',
    ]
    const colorIndex = name.charCodeAt(0) % colors.length
    const bgColor = colors[colorIndex]

    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center justify-center rounded-full text-white font-semibold',
          sizeClasses[size],
          bgColor,
          className
        )}
        {...props}
      >
        {initials}
      </div>
    )
  }
)
Avatar.displayName = 'Avatar'

export { Avatar }
