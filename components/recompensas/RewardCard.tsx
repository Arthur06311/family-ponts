'use client'

import { useState } from 'react'
import { Gift, Star, ShoppingCart, Check, Infinity, Package } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn, formatPoints } from '@/lib/utils'
import type { Reward } from '@/types/database.types'

interface RewardCardProps {
  reward: Reward
  currentPoints?: number
  onRedeem?: () => void
  onView?: () => void
  isRedeeming?: boolean
  variant?: 'default' | 'compact' | 'featured'
  className?: string
}

export function RewardCard({
  reward,
  currentPoints = 0,
  onRedeem,
  onView,
  isRedeeming = false,
  variant = 'default',
  className,
}: RewardCardProps) {
  const canAfford = currentPoints >= reward.cost
  const isAvailable = reward.is_active && (reward.quantity === null || reward.quantity > 0)
  const canRedeem = canAfford && isAvailable

  if (variant === 'featured') {
    return (
      <FeaturedRewardCard
        reward={reward}
        currentPoints={currentPoints}
        onRedeem={onRedeem}
        isRedeeming={isRedeeming}
      />
    )
  }

  if (variant === 'compact') {
    return (
      <CompactRewardCard
        reward={reward}
        currentPoints={currentPoints}
        onRedeem={onRedeem}
        isRedeeming={isRedeeming}
      />
    )
  }

  return (
    <Card
      className={cn(
        'group overflow-hidden transition-all duration-200 card-hover',
        !isAvailable && 'opacity-60',
        className
      )}
      onClick={onView}
    >
      {/* Image */}
      <div className="relative h-40 bg-gradient-to-br from-violet-100 to-purple-100 overflow-hidden">
        {reward.image_url ? (
          <img
            src={reward.image_url}
            alt={reward.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center">
            <Gift className="h-16 w-16 text-violet-300" />
          </div>
        )}
        
        {/* Quantity badge */}
        {reward.quantity !== null && (
          <Badge 
            variant={reward.quantity > 0 ? 'secondary' : 'destructive'}
            className="absolute top-2 right-2"
          >
            {reward.quantity > 0 ? (
              <>
                <Package className="h-3 w-3 mr-1" />
                {reward.quantity} restantes
              </>
            ) : (
              'Esgotado'
            )}
          </Badge>
        )}
        
        {reward.quantity === null && (
          <Badge variant="outline" className="absolute top-2 right-2 bg-white/80">
            <Infinity className="h-3 w-3 mr-1" />
            Ilimitado
          </Badge>
        )}
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1">{reward.title}</h3>
        {reward.description && (
          <p className="text-sm text-gray-500 line-clamp-2 mb-3">
            {reward.description}
          </p>
        )}

        {/* Price and action */}
        <div className="flex items-center justify-between gap-2">
          <div className={cn(
            'flex items-center gap-1.5 font-bold',
            canAfford ? 'text-violet-600' : 'text-gray-400'
          )}>
            <Star className="h-5 w-5 fill-current" />
            <span className="text-lg">{formatPoints(reward.cost)}</span>
          </div>

          {onRedeem && (
            <Button
              size="sm"
              variant={canRedeem ? 'default' : 'outline'}
              className={cn(
                canRedeem && 'gradient-points text-white'
              )}
              onClick={(e) => {
                e.stopPropagation()
                onRedeem()
              }}
              disabled={!canRedeem || isRedeeming}
            >
              {isRedeeming ? (
                'Resgatando...'
              ) : canRedeem ? (
                <>
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  Resgatar
                </>
              ) : !isAvailable ? (
                'Indisponível'
              ) : (
                `Faltam ${formatPoints(reward.cost - currentPoints)}`
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// Featured variant for hero rewards
function FeaturedRewardCard({
  reward,
  currentPoints = 0,
  onRedeem,
  isRedeeming,
}: {
  reward: Reward
  currentPoints?: number
  onRedeem?: () => void
  isRedeeming?: boolean
}) {
  const canAfford = currentPoints >= reward.cost
  const progress = Math.min((currentPoints / reward.cost) * 100, 100)

  return (
    <Card className="overflow-hidden bg-gradient-to-br from-violet-500 to-purple-600 text-white">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="h-20 w-20 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
            {reward.image_url ? (
              <img
                src={reward.image_url}
                alt={reward.title}
                className="h-full w-full object-cover rounded-xl"
              />
            ) : (
              <Gift className="h-10 w-10 text-white" />
            )}
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-bold mb-1">{reward.title}</h3>
            {reward.description && (
              <p className="text-sm text-white/80 line-clamp-2">{reward.description}</p>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>{formatPoints(currentPoints)} / {formatPoints(reward.cost)}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {onRedeem && (
          <Button
            className="w-full mt-4 bg-white text-violet-600 hover:bg-white/90"
            disabled={!canAfford || isRedeeming}
            onClick={onRedeem}
          >
            {canAfford ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Resgatar Agora
              </>
            ) : (
              `Faltam ${formatPoints(reward.cost - currentPoints)} pontos`
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

// Compact variant for lists
function CompactRewardCard({
  reward,
  currentPoints = 0,
  onRedeem,
  isRedeeming,
}: {
  reward: Reward
  currentPoints?: number
  onRedeem?: () => void
  isRedeeming?: boolean
}) {
  const canAfford = currentPoints >= reward.cost

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border bg-white hover:shadow-sm transition-shadow">
      <div className="h-12 w-12 rounded-lg bg-violet-100 flex items-center justify-center shrink-0">
        {reward.image_url ? (
          <img
            src={reward.image_url}
            alt={reward.title}
            className="h-full w-full object-cover rounded-lg"
          />
        ) : (
          <Gift className="h-6 w-6 text-violet-500" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 truncate">{reward.title}</p>
        <div className={cn(
          'flex items-center gap-1 text-sm',
          canAfford ? 'text-violet-600' : 'text-gray-400'
        )}>
          <Star className="h-3 w-3 fill-current" />
          <span>{formatPoints(reward.cost)}</span>
        </div>
      </div>

      {onRedeem && (
        <Button
          size="sm"
          variant={canAfford ? 'default' : 'ghost'}
          className={canAfford ? 'gradient-points text-white' : ''}
          disabled={!canAfford || isRedeeming}
          onClick={onRedeem}
        >
          {canAfford ? 'Resgatar' : 'Sem pontos'}
        </Button>
      )}
    </div>
  )
}
