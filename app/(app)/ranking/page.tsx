'use client'

import { Trophy, Medal, Flame, TrendingUp, Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { PageContainer, PageHeader } from '@/components/layout/PageContainer'
import { cn, formatPoints } from '@/lib/utils'

// Mock data
const mockRanking = [
  { 
    id: '1', 
    name: 'Maria', 
    avatar_url: null, 
    points: 1580, 
    tasksCompleted: 42,
    streak: 7,
    weeklyChange: 320 
  },
  { 
    id: '2', 
    name: 'João', 
    avatar_url: null, 
    points: 1250, 
    tasksCompleted: 35,
    streak: 5,
    weeklyChange: 185 
  },
  { 
    id: '3', 
    name: 'Pedro', 
    avatar_url: null, 
    points: 980, 
    tasksCompleted: 28,
    streak: 3,
    weeklyChange: 150 
  },
]

const currentUserId = '2' // João

export default function RankingPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Ranking"
        description="Veja quem está no topo esta semana!"
      />

      {/* Podium */}
      <div className="flex items-end justify-center gap-4 mb-8 pt-8">
        {/* 2nd Place */}
        {mockRanking[1] && (
          <PodiumCard
            position={2}
            member={mockRanking[1]}
            isCurrentUser={mockRanking[1].id === currentUserId}
          />
        )}
        
        {/* 1st Place */}
        {mockRanking[0] && (
          <PodiumCard
            position={1}
            member={mockRanking[0]}
            isCurrentUser={mockRanking[0].id === currentUserId}
          />
        )}
        
        {/* 3rd Place */}
        {mockRanking[2] && (
          <PodiumCard
            position={3}
            member={mockRanking[2]}
            isCurrentUser={mockRanking[2].id === currentUserId}
          />
        )}
      </div>

      {/* Full Ranking List */}
      <Card>
        <CardContent className="p-0">
          <div className="divide-y">
            {mockRanking.map((member, index) => (
              <RankingRow
                key={member.id}
                position={index + 1}
                member={member}
                isCurrentUser={member.id === currentUserId}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Stats */}
      <div className="grid grid-cols-3 gap-4 mt-8">
        <StatsCard
          icon={<Trophy className="h-6 w-6 text-amber-500" />}
          label="Líder"
          value={mockRanking[0]?.name || '-'}
        />
        <StatsCard
          icon={<Star className="h-6 w-6 text-violet-500" />}
          label="Total de Pontos"
          value={formatPoints(mockRanking.reduce((sum, m) => sum + m.points, 0))}
        />
        <StatsCard
          icon={<Flame className="h-6 w-6 text-orange-500" />}
          label="Maior Streak"
          value={`${Math.max(...mockRanking.map(m => m.streak))} dias`}
        />
      </div>
    </PageContainer>
  )
}

function PodiumCard({
  position,
  member,
  isCurrentUser,
}: {
  position: 1 | 2 | 3
  member: typeof mockRanking[0]
  isCurrentUser: boolean
}) {
  const heights = {
    1: 'h-32',
    2: 'h-24',
    3: 'h-20',
  }

  const colors = {
    1: 'from-amber-400 to-amber-500',
    2: 'from-gray-300 to-gray-400',
    3: 'from-orange-300 to-orange-400',
  }

  const medals = {
    1: '🥇',
    2: '🥈',
    3: '🥉',
  }

  return (
    <div className={cn(
      'flex flex-col items-center',
      position === 1 && '-mt-8'
    )}>
      {/* Avatar */}
      <div className="relative mb-2">
        <Avatar 
          name={member.name} 
          src={member.avatar_url} 
          size="xl"
          className={cn(
            'ring-4',
            position === 1 && 'ring-amber-400',
            position === 2 && 'ring-gray-300',
            position === 3 && 'ring-orange-300',
            isCurrentUser && 'ring-emerald-500'
          )}
        />
        <span className="absolute -bottom-1 -right-1 text-2xl">
          {medals[position]}
        </span>
      </div>
      
      {/* Name */}
      <span className={cn(
        'font-semibold text-gray-900 text-center',
        isCurrentUser && 'text-emerald-600'
      )}>
        {member.name}
        {isCurrentUser && ' (você)'}
      </span>
      
      {/* Points */}
      <span className="text-sm text-gray-500">
        {formatPoints(member.points)} pts
      </span>

      {/* Podium */}
      <div className={cn(
        'w-20 mt-3 rounded-t-lg bg-gradient-to-b text-white flex items-center justify-center font-bold text-2xl',
        heights[position],
        colors[position]
      )}>
        {position}
      </div>
    </div>
  )
}

function RankingRow({
  position,
  member,
  isCurrentUser,
}: {
  position: number
  member: typeof mockRanking[0]
  isCurrentUser: boolean
}) {
  return (
    <div className={cn(
      'flex items-center gap-4 p-4',
      isCurrentUser && 'bg-emerald-50'
    )}>
      {/* Position */}
      <div className={cn(
        'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm',
        position === 1 && 'bg-amber-100 text-amber-700',
        position === 2 && 'bg-gray-200 text-gray-700',
        position === 3 && 'bg-orange-100 text-orange-700',
        position > 3 && 'bg-gray-100 text-gray-500'
      )}>
        {position}
      </div>

      {/* Avatar & Name */}
      <Avatar name={member.name} src={member.avatar_url} size="md" />
      <div className="flex-1 min-w-0">
        <span className={cn(
          'font-semibold text-gray-900',
          isCurrentUser && 'text-emerald-600'
        )}>
          {member.name}
          {isCurrentUser && ' (você)'}
        </span>
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <span>{member.tasksCompleted} tarefas</span>
          {member.streak > 0 && (
            <span className="flex items-center gap-1 text-orange-500">
              <Flame className="h-3 w-3" />
              {member.streak} dias
            </span>
          )}
        </div>
      </div>

      {/* Points */}
      <div className="text-right">
        <div className="font-bold text-gray-900">
          {formatPoints(member.points)}
        </div>
        {member.weeklyChange > 0 && (
          <div className="flex items-center gap-1 text-xs text-emerald-600">
            <TrendingUp className="h-3 w-3" />
            +{formatPoints(member.weeklyChange)}
          </div>
        )}
      </div>
    </div>
  )
}

function StatsCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <Card>
      <CardContent className="p-4 text-center">
        <div className="flex justify-center mb-2">{icon}</div>
        <p className="text-xs text-gray-500 mb-1">{label}</p>
        <p className="font-bold text-gray-900">{value}</p>
      </CardContent>
    </Card>
  )
}
