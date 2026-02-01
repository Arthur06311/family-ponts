'use client'

import { useState } from 'react'
import { 
  Camera, 
  Edit2, 
  Trophy, 
  Star, 
  CheckCircle2, 
  Gift,
  Calendar,
  LogOut
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { PageContainer } from '@/components/layout/PageContainer'
import { PointsDisplayCard } from '@/components/pontos/PointsBadge'
import { cn, formatPoints } from '@/lib/utils'

// Mock data
const mockUser = {
  id: '3',
  name: 'João Silva',
  email: 'joao@email.com',
  avatar_url: null,
  role: 'member' as const,
  points: 1250,
  created_at: '2024-01-15T10:00:00Z',
}

const mockStats = {
  totalTasksCompleted: 87,
  totalPointsEarned: 2450,
  totalRewardsRedeemed: 12,
  currentStreak: 5,
  longestStreak: 14,
  rank: 2,
}

const mockRecentTransactions = [
  { id: '1', type: 'task', amount: 25, description: 'Fazer a lição de casa', date: '2024-01-20' },
  { id: '2', type: 'task', amount: 10, description: 'Arrumar a cama', date: '2024-01-20' },
  { id: '3', type: 'reward', amount: -50, description: '30 min de videogame', date: '2024-01-19' },
  { id: '4', type: 'task', amount: 15, description: 'Lavar a louça', date: '2024-01-19' },
  { id: '5', type: 'bonus', amount: 50, description: 'Bônus: 5 dias seguidos', date: '2024-01-18' },
]

const mockAchievements = [
  { id: '1', name: 'Primeiros Passos', icon: '🎯', unlocked: true },
  { id: '2', name: '100 Pontos', icon: '💯', unlocked: true },
  { id: '3', name: '5 Dias Seguidos', icon: '🔥', unlocked: true },
  { id: '4', name: '500 Pontos', icon: '⭐', unlocked: true },
  { id: '5', name: '1000 Pontos', icon: '🏆', unlocked: true },
  { id: '6', name: '30 Dias Seguidos', icon: '🌟', unlocked: false },
]

export default function PerfilPage() {
  return (
    <PageContainer>
      {/* Profile Header */}
      <div className="relative mb-8">
        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl" />
        
        {/* Avatar & Info */}
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 -mt-12 px-4">
          <div className="relative">
            <Avatar 
              name={mockUser.name} 
              src={mockUser.avatar_url} 
              size="xl"
              className="ring-4 ring-white h-24 w-24 text-2xl"
            />
            <Button
              size="icon"
              variant="secondary"
              className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full"
            >
              <Camera className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex-1 text-center sm:text-left pb-2">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-bold text-gray-900">{mockUser.name}</h1>
              {mockUser.role === 'admin' && (
                <Badge variant="warning">Admin</Badge>
              )}
            </div>
            <p className="text-gray-500">{mockUser.email}</p>
          </div>

          <Button variant="outline" className="mb-2">
            <Edit2 className="h-4 w-4 mr-2" />
            Editar Perfil
          </Button>
        </div>
      </div>

      {/* Points Card */}
      <div className="mb-8">
        <PointsDisplayCard points={mockUser.points} label="Seus pontos atuais" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={<CheckCircle2 className="h-5 w-5 text-emerald-500" />}
          label="Tarefas"
          value={mockStats.totalTasksCompleted.toString()}
        />
        <StatCard
          icon={<Star className="h-5 w-5 text-amber-500" />}
          label="Total Ganho"
          value={formatPoints(mockStats.totalPointsEarned)}
        />
        <StatCard
          icon={<Gift className="h-5 w-5 text-violet-500" />}
          label="Resgates"
          value={mockStats.totalRewardsRedeemed.toString()}
        />
        <StatCard
          icon={<Trophy className="h-5 w-5 text-orange-500" />}
          label="Posição"
          value={`#${mockStats.rank}`}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              Conquistas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              {mockAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={cn(
                    'flex flex-col items-center p-3 rounded-lg text-center',
                    achievement.unlocked
                      ? 'bg-amber-50'
                      : 'bg-gray-100 opacity-50'
                  )}
                >
                  <span className="text-2xl mb-1">{achievement.icon}</span>
                  <span className="text-xs font-medium text-gray-700">
                    {achievement.name}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Calendar className="h-5 w-5 text-violet-500" />
              Histórico Recente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockRecentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between py-2 border-b last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center',
                      transaction.amount > 0 ? 'bg-emerald-100' : 'bg-red-100'
                    )}>
                      {transaction.type === 'task' && (
                        <CheckCircle2 className={cn(
                          'h-4 w-4',
                          transaction.amount > 0 ? 'text-emerald-600' : 'text-red-600'
                        )} />
                      )}
                      {transaction.type === 'reward' && (
                        <Gift className="h-4 w-4 text-red-600" />
                      )}
                      {transaction.type === 'bonus' && (
                        <Star className="h-4 w-4 text-emerald-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {transaction.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(transaction.date).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                  <span className={cn(
                    'font-semibold',
                    transaction.amount > 0 ? 'text-emerald-600' : 'text-red-600'
                  )}>
                    {transaction.amount > 0 ? '+' : ''}{formatPoints(transaction.amount)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Logout Button */}
      <div className="mt-8 text-center">
        <Button variant="outline" className="text-red-600 hover:bg-red-50">
          <LogOut className="h-4 w-4 mr-2" />
          Sair da Conta
        </Button>
      </div>
    </PageContainer>
  )
}

function StatCard({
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
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-xs text-gray-500">{label}</p>
      </CardContent>
    </Card>
  )
}
