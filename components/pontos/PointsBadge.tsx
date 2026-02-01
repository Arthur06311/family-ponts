'use client'

import { Star, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn, formatPoints } from '@/lib/utils'

interface PointsBadgeProps {
  points: number
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showIcon?: boolean
  animated?: boolean
  trend?: 'up' | 'down' | 'neutral'
  className?: string
}

const sizeClasses = {
  sm: 'text-sm px-2 py-0.5 gap-1',
  md: 'text-base px-3 py-1 gap-1.5',
  lg: 'text-lg px-4 py-1.5 gap-2',
  xl: 'text-2xl px-5 py-2 gap-2',
}

const iconSizes = {
  sm: 'h-3 w-3',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
  xl: 'h-6 w-6',
}

export function PointsBadge({
  points,
  size = 'md',
  showIcon = true,
  animated = false,
  trend,
  className,
}: PointsBadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full font-bold gradient-points text-white shadow-md',
        sizeClasses[size],
        animated && 'animate-pulse-glow',
        className
      )}
    >
      {showIcon && <Star className={cn(iconSizes[size], 'fill-current')} />}
      <span>{formatPoints(points)}</span>
      {trend && (
        <TrendIndicator trend={trend} size={size} />
      )}
    </div>
  )
}

function TrendIndicator({ trend, size }: { trend: 'up' | 'down' | 'neutral'; size: string }) {
  const Icon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const colors = {
    up: 'text-emerald-200',
    down: 'text-red-200',
    neutral: 'text-gray-200',
  }
  
  return <Icon className={cn(iconSizes[size as keyof typeof iconSizes], colors[trend])} />
}

// Variante compacta para listas
interface PointsChipProps {
  points: number
  positive?: boolean
  className?: string
}

export function PointsChip({ points, positive = true, className }: PointsChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-sm font-semibold',
        positive ? 'text-emerald-600' : 'text-red-600',
        className
      )}
    >
      {positive ? '+' : ''}{formatPoints(points)}
      <Star className="h-3 w-3 fill-current" />
    </span>
  )
}

// Card de destaque de pontos
interface PointsDisplayCardProps {
  points: number
  label?: string
  className?: string
}

export function PointsDisplayCard({ 
  points, 
  label = 'Seus pontos',
  className 
}: PointsDisplayCardProps) {
  return (
    <div className={cn(
      'relative overflow-hidden rounded-2xl gradient-points p-6 text-white',
      className
    )}>
      {/* Background decoration */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10" />
      <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-white/5" />
      
      <div className="relative">
        <p className="text-sm text-white/80 mb-1">{label}</p>
        <div className="flex items-center gap-3">
          <Star className="h-8 w-8 fill-current" />
          <span className="text-4xl font-bold">{formatPoints(points)}</span>
        </div>
      </div>
    </div>
  )
}
