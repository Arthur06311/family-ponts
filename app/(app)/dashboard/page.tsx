'use client'

import { 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Star,
  Gift,
  ArrowRight,
  Trophy
} from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { PageContainer, PageHeader } from '@/components/layout/PageContainer'
import { PointsDisplayCard, PointsChip } from '@/components/pontos/PointsBadge'
import { TaskCard } from '@/components/tarefas/TaskCard'
import { RewardCard } from '@/components/recompensas/RewardCard'
import { cn, formatPoints } from '@/lib/utils'

// Mock data - em produção virá do Supabase
const mockUser = {
  name: 'João',
  points: 1250,
}

const mockPendingTasks = [
  {
    id: '1',
    family_id: '1',
    title: 'Arrumar a cama',
    description: 'Deixar a cama bem arrumada todos os dias',
    points: 10,
    icon_url: null,
    recurrence: 'daily' as const,
    assigned_to: null,
    is_active: true,
    created_by: null,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    family_id: '1',
    title: 'Fazer a lição de casa',
    description: 'Completar todas as tarefas escolares do dia',
    points: 25,
    icon_url: null,
    recurrence: 'daily' as const,
    assigned_to: null,
    is_active: true,
    created_by: null,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    family_id: '1',
    title: 'Lavar a louça',
    description: null,
    points: 15,
    icon_url: null,
    recurrence: 'once' as const,
    assigned_to: null,
    is_active: true,
    created_by: null,
    created_at: new Date().toISOString(),
  },
]

const mockRecentRewards = [
  {
    id: '1',
    family_id: '1',
    title: '30 min de videogame',
    description: 'Meia hora de jogos eletrônicos',
    cost: 50,
    image_url: null,
    quantity: null,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    family_id: '1',
    title: 'Escolher o filme da noite',
    description: 'Você escolhe o que a família vai assistir',
    cost: 100,
    image_url: null,
    quantity: null,
    is_active: true,
    created_at: new Date().toISOString(),
  },
]

const mockRanking = [
  { name: 'Maria', points: 1580, avatar_url: null },
  { name: 'João', points: 1250, avatar_url: null },
  { name: 'Pedro', points: 980, avatar_url: null },
]

const mockWeeklyStats = {
  tasksCompleted: 12,
  pointsEarned: 185,
  streak: 5,
}

const mockPendingApprovals = 3

export default function DashboardPage() {
  return (
    <PageContainer>
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Olá, {mockUser.name}! 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Veja o que tem para hoje e conquiste mais pontos!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Points Card */}
        <div className="col-span-2">
          <PointsDisplayCard points={mockUser.points} />
        </div>
        
        {/* Weekly Stats */}
        <StatsCard
          icon={<CheckCircle2 className="h-5 w-5 text-emerald-500" />}
          label="Tarefas esta semana"
          value={mockWeeklyStats.tasksCompleted.toString()}
          trend="+3"
          trendUp
        />
        <StatsCard
          icon={<TrendingUp className="h-5 w-5 text-violet-500" />}
          label="Pontos ganhos"
          value={formatPoints(mockWeeklyStats.pointsEarned)}
          subtext={`🔥 ${mockWeeklyStats.streak} dias seguidos`}
        />
      </div>

      {/* Pending Approvals Alert (Admin only) */}
      {mockPendingApprovals > 0 && (
        <Card className="mb-8 border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="font-semibold text-amber-900">
                    {mockPendingApprovals} tarefas aguardando aprovação
                  </p>
                  <p className="text-sm text-amber-700">
                    Revise as tarefas completadas pela família
                  </p>
                </div>
              </div>
              <Button variant="warning" size="sm">
                Revisar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Tasks Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pending Tasks */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Tarefas de Hoje
              </h2>
              <Link href="/tarefas">
                <Button variant="ghost" size="sm">
                  Ver todas
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
            <div className="space-y-3">
              {mockPendingTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onComplete={() => console.log('Complete', task.id)}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Mini Ranking */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  Ranking da Semana
                </CardTitle>
                <Link href="/ranking">
                  <Button variant="ghost" size="sm">Ver</Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {mockRanking.map((member, index) => (
                  <div key={member.name} className="flex items-center gap-3">
                    <div className={cn(
                      'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                      index === 0 && 'bg-amber-100 text-amber-700',
                      index === 1 && 'bg-gray-200 text-gray-700',
                      index === 2 && 'bg-orange-100 text-orange-700'
                    )}>
                      {index + 1}
                    </div>
                    <Avatar name={member.name} src={member.avatar_url} size="sm" />
                    <span className="flex-1 font-medium text-gray-900 truncate">
                      {member.name}
                    </span>
                    <PointsChip points={member.points} positive />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Featured Rewards */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Gift className="h-5 w-5 text-violet-500" />
                  Próximas Recompensas
                </CardTitle>
                <Link href="/recompensas">
                  <Button variant="ghost" size="sm">Ver</Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {mockRecentRewards.map((reward) => (
                  <RewardCard
                    key={reward.id}
                    reward={reward}
                    currentPoints={mockUser.points}
                    variant="compact"
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  )
}

function StatsCard({
  icon,
  label,
  value,
  trend,
  trendUp,
  subtext,
}: {
  icon: React.ReactNode
  label: string
  value: string
  trend?: string
  trendUp?: boolean
  subtext?: string
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-3 mb-2">
          {icon}
          <span className="text-sm text-gray-500">{label}</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-gray-900">{value}</span>
          {trend && (
            <Badge variant={trendUp ? 'success' : 'destructive'} className="text-xs">
              {trend}
            </Badge>
          )}
        </div>
        {subtext && (
          <p className="text-sm text-gray-500 mt-1">{subtext}</p>
        )}
      </CardContent>
    </Card>
  )
}
