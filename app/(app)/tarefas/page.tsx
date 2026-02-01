'use client'

import { useState } from 'react'
import { Plus, Filter, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PageContainer, PageHeader } from '@/components/layout/PageContainer'
import { TaskCard } from '@/components/tarefas/TaskCard'
import { cn } from '@/lib/utils'

// Mock data
const mockTasks = [
  {
    id: '1',
    family_id: '1',
    title: 'Arrumar a cama',
    description: 'Deixar a cama bem arrumada todos os dias pela manhã',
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
    assigned_to: '1',
    assigned_member: { id: '1', family_id: '1', user_id: '1', name: 'João', avatar_url: null, role: 'member' as const, points: 100, created_at: '' },
    is_active: true,
    created_by: null,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    family_id: '1',
    title: 'Lavar a louça',
    description: 'Lavar, enxaguar e guardar toda a louça após as refeições',
    points: 15,
    icon_url: null,
    recurrence: 'once' as const,
    assigned_to: null,
    is_active: true,
    created_by: null,
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    family_id: '1',
    title: 'Limpar o quarto',
    description: 'Organizar brinquedos, roupas e fazer uma limpeza geral no quarto',
    points: 30,
    icon_url: null,
    recurrence: 'weekly' as const,
    assigned_to: null,
    is_active: true,
    created_by: null,
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    family_id: '1',
    title: 'Passear com o cachorro',
    description: 'Levar o Rex para passear por pelo menos 20 minutos',
    points: 20,
    icon_url: null,
    recurrence: 'daily' as const,
    assigned_to: null,
    is_active: true,
    created_by: null,
    created_at: new Date().toISOString(),
  },
]

type FilterType = 'all' | 'daily' | 'weekly' | 'once'

export default function TarefasPage() {
  const [filter, setFilter] = useState<FilterType>('all')
  const [completingTask, setCompletingTask] = useState<string | null>(null)

  const filteredTasks = mockTasks.filter((task) => {
    if (filter === 'all') return true
    return task.recurrence === filter
  })

  const handleComplete = async (taskId: string) => {
    setCompletingTask(taskId)
    // TODO: Implement task completion with Supabase
    console.log('Completing task:', taskId)
    setTimeout(() => setCompletingTask(null), 1000)
  }

  return (
    <PageContainer>
      <PageHeader
        title="Tarefas"
        description="Complete tarefas e ganhe pontos!"
        action={
          <Button className="gradient-primary text-white">
            <Plus className="h-4 w-4 mr-2" />
            Nova Tarefa
          </Button>
        }
      />

      {/* Filters */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        <FilterButton
          active={filter === 'all'}
          onClick={() => setFilter('all')}
          count={mockTasks.length}
        >
          Todas
        </FilterButton>
        <FilterButton
          active={filter === 'daily'}
          onClick={() => setFilter('daily')}
          count={mockTasks.filter((t) => t.recurrence === 'daily').length}
        >
          Diárias
        </FilterButton>
        <FilterButton
          active={filter === 'weekly'}
          onClick={() => setFilter('weekly')}
          count={mockTasks.filter((t) => t.recurrence === 'weekly').length}
        >
          Semanais
        </FilterButton>
        <FilterButton
          active={filter === 'once'}
          onClick={() => setFilter('once')}
          count={mockTasks.filter((t) => t.recurrence === 'once').length}
        >
          Únicas
        </FilterButton>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12">
            <CheckCircle2 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Nenhuma tarefa encontrada</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={() => handleComplete(task.id)}
              isCompleting={completingTask === task.id}
            />
          ))
        )}
      </div>
    </PageContainer>
  )
}

function FilterButton({
  children,
  active,
  onClick,
  count,
}: {
  children: React.ReactNode
  active: boolean
  onClick: () => void
  count: number
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap',
        active
          ? 'bg-emerald-500 text-white'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      )}
    >
      {children}
      <Badge variant={active ? 'secondary' : 'outline'} className="text-xs">
        {count}
      </Badge>
    </button>
  )
}
