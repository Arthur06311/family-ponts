'use client'

import { useState } from 'react'
import { 
  CheckCircle2, 
  Clock, 
  User, 
  Repeat, 
  Star,
  ChevronRight,
  Camera,
  MoreVertical
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { PointsChip } from '@/components/pontos/PointsBadge'
import { cn } from '@/lib/utils'
import type { Task, Member } from '@/types/database.types'

interface TaskCardProps {
  task: Task & {
    assigned_member?: Member | null
  }
  onComplete?: () => void
  onView?: () => void
  isCompleting?: boolean
  showAssignee?: boolean
  variant?: 'default' | 'compact' | 'detailed'
  className?: string
}

const recurrenceLabels = {
  once: null,
  daily: 'Diária',
  weekly: 'Semanal',
}

const recurrenceColors = {
  once: 'bg-gray-100',
  daily: 'bg-blue-100 text-blue-700',
  weekly: 'bg-purple-100 text-purple-700',
}

export function TaskCard({
  task,
  onComplete,
  onView,
  isCompleting = false,
  showAssignee = true,
  variant = 'default',
  className,
}: TaskCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  if (variant === 'compact') {
    return (
      <CompactTaskCard 
        task={task} 
        onComplete={onComplete}
        isCompleting={isCompleting}
      />
    )
  }

  return (
    <Card
      className={cn(
        'group overflow-hidden transition-all duration-200 card-hover cursor-pointer',
        !task.is_active && 'opacity-60',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onView}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          {/* Icon/Image */}
          <div className="flex-shrink-0">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white shadow-md">
              <CheckCircle2 className="h-6 w-6" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-gray-900 truncate">
                  {task.title}
                </h3>
                {task.description && (
                  <p className="text-sm text-gray-500 line-clamp-2 mt-0.5">
                    {task.description}
                  </p>
                )}
              </div>
              
              {/* Points Badge */}
              <div className="flex-shrink-0">
                <PointsChip points={task.points} />
              </div>
            </div>

            {/* Meta info */}
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              {/* Recurrence Badge */}
              {task.recurrence !== 'once' && (
                <Badge variant="outline" className={cn('text-xs', recurrenceColors[task.recurrence])}>
                  <Repeat className="h-3 w-3 mr-1" />
                  {recurrenceLabels[task.recurrence]}
                </Badge>
              )}

              {/* Assignee */}
              {showAssignee && task.assigned_member && (
                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                  <Avatar 
                    name={task.assigned_member.name} 
                    src={task.assigned_member.avatar_url}
                    size="sm"
                  />
                  <span className="truncate max-w-[100px]">
                    {task.assigned_member.name}
                  </span>
                </div>
              )}
              
              {!task.assigned_to && (
                <div className="flex items-center gap-1.5 text-sm text-gray-400">
                  <User className="h-4 w-4" />
                  <span>Livre</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Button */}
          <div className="flex-shrink-0">
            {onComplete ? (
              <Button
                size="sm"
                variant="success"
                className={cn(
                  'transition-all',
                  isHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                )}
                onClick={(e) => {
                  e.stopPropagation()
                  onComplete()
                }}
                disabled={isCompleting}
              >
                {isCompleting ? (
                  <Clock className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-1" />
                    Concluir
                  </>
                )}
              </Button>
            ) : (
              <ChevronRight className="h-5 w-5 text-gray-400" />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Compact variant for lists
function CompactTaskCard({ 
  task, 
  onComplete,
  isCompleting 
}: { 
  task: Task
  onComplete?: () => void
  isCompleting?: boolean
}) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border bg-white hover:shadow-sm transition-shadow">
      <Button
        size="icon"
        variant={onComplete ? 'outline' : 'ghost'}
        className="h-8 w-8 rounded-full shrink-0"
        onClick={onComplete}
        disabled={isCompleting}
      >
        <CheckCircle2 className={cn(
          'h-5 w-5',
          onComplete ? 'text-gray-400' : 'text-emerald-500'
        )} />
      </Button>
      
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 truncate">{task.title}</p>
      </div>
      
      <PointsChip points={task.points} />
    </div>
  )
}

// Task completion status card
interface TaskCompletionCardProps {
  task: Task
  status: 'pending' | 'approved' | 'rejected'
  memberName: string
  completedAt: string
  proofUrl?: string | null
  onApprove?: () => void
  onReject?: () => void
}

export function TaskCompletionCard({
  task,
  status,
  memberName,
  completedAt,
  proofUrl,
  onApprove,
  onReject,
}: TaskCompletionCardProps) {
  const statusConfig = {
    pending: { label: 'Aguardando', variant: 'warning' as const, color: 'border-amber-200 bg-amber-50' },
    approved: { label: 'Aprovada', variant: 'success' as const, color: 'border-emerald-200 bg-emerald-50' },
    rejected: { label: 'Rejeitada', variant: 'destructive' as const, color: 'border-red-200 bg-red-50' },
  }

  const config = statusConfig[status]

  return (
    <Card className={cn('overflow-hidden', config.color)}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          {proofUrl && (
            <div className="h-16 w-16 rounded-lg bg-gray-200 overflow-hidden shrink-0">
              <img src={proofUrl} alt="Comprovação" className="h-full w-full object-cover" />
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-semibold text-gray-900">{task.title}</h4>
                <p className="text-sm text-gray-600">{memberName}</p>
              </div>
              <Badge variant={config.variant}>{config.label}</Badge>
            </div>
            
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
              <Clock className="h-4 w-4" />
              <span>{new Date(completedAt).toLocaleDateString('pt-BR')}</span>
              <span className="text-gray-300">•</span>
              <PointsChip points={task.points} />
            </div>
          </div>
        </div>

        {status === 'pending' && (onApprove || onReject) && (
          <div className="flex gap-2 mt-4 pt-4 border-t">
            {onReject && (
              <Button variant="outline" size="sm" onClick={onReject} className="flex-1">
                Rejeitar
              </Button>
            )}
            {onApprove && (
              <Button variant="success" size="sm" onClick={onApprove} className="flex-1">
                <CheckCircle2 className="h-4 w-4 mr-1" />
                Aprovar
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
