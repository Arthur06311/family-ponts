'use client'

import { useState } from 'react'
import { 
  UserPlus, 
  Copy, 
  Check, 
  Shield, 
  Crown,
  MoreVertical,
  Settings
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { PageContainer, PageHeader } from '@/components/layout/PageContainer'
import { PointsBadge } from '@/components/pontos/PointsBadge'
import { cn } from '@/lib/utils'

// Mock data
const mockFamily = {
  id: '1',
  name: 'Família Silva',
  code: 'ABC123',
}

const mockMembers = [
  {
    id: '1',
    family_id: '1',
    user_id: '1',
    name: 'Papai (Carlos)',
    avatar_url: null,
    role: 'admin' as const,
    points: 0,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    family_id: '1',
    user_id: '2',
    name: 'Mamãe (Ana)',
    avatar_url: null,
    role: 'admin' as const,
    points: 0,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    family_id: '1',
    user_id: '3',
    name: 'João',
    avatar_url: null,
    role: 'member' as const,
    points: 1250,
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    family_id: '1',
    user_id: '4',
    name: 'Maria',
    avatar_url: null,
    role: 'member' as const,
    points: 1580,
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    family_id: '1',
    user_id: '5',
    name: 'Pedro',
    avatar_url: null,
    role: 'member' as const,
    points: 980,
    created_at: new Date().toISOString(),
  },
]

export default function FamiliaPage() {
  const [copied, setCopied] = useState(false)

  const copyCode = () => {
    navigator.clipboard.writeText(mockFamily.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const admins = mockMembers.filter((m) => m.role === 'admin')
  const members = mockMembers.filter((m) => m.role === 'member')

  return (
    <PageContainer>
      <PageHeader
        title={mockFamily.name}
        description="Gerencie os membros da sua família"
        action={
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Configurações
          </Button>
        }
      />

      {/* Invite Card */}
      <Card className="mb-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold mb-1">
                Convide membros da família
              </h3>
              <p className="text-white/80 text-sm">
                Compartilhe o código abaixo para adicionar novos membros
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-white/20 rounded-lg px-4 py-2 font-mono text-xl tracking-widest">
                {mockFamily.code}
              </div>
              <Button
                variant="secondary"
                size="icon"
                onClick={copyCode}
                className="shrink-0"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Members Lists */}
      <div className="space-y-6">
        {/* Admins */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Crown className="h-5 w-5 text-amber-500" />
            Administradores
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {admins.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </section>

        {/* Members */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Shield className="h-5 w-5 text-violet-500" />
            Membros ({members.length})
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {members.map((member) => (
              <MemberCard key={member.id} member={member} showPoints />
            ))}
          </div>
        </section>
      </div>

      {/* Add Member Button */}
      <div className="mt-8 text-center">
        <Button variant="outline" size="lg">
          <UserPlus className="h-4 w-4 mr-2" />
          Adicionar Membro Manualmente
        </Button>
      </div>
    </PageContainer>
  )
}

function MemberCard({ 
  member, 
  showPoints = false 
}: { 
  member: typeof mockMembers[0]
  showPoints?: boolean
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <Card className="card-hover">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <Avatar name={member.name} src={member.avatar_url} size="lg" />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900 truncate">
                {member.name}
              </span>
              {member.role === 'admin' && (
                <Badge variant="warning" className="text-xs">
                  Admin
                </Badge>
              )}
            </div>
            {showPoints && (
              <div className="mt-1">
                <PointsBadge points={member.points} size="sm" />
              </div>
            )}
          </div>

          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <MoreVertical className="h-4 w-4" />
            </Button>

            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-0 mt-1 w-40 rounded-lg border bg-white shadow-lg z-50 py-1">
                  <button className="w-full px-3 py-2 text-sm text-left hover:bg-gray-100">
                    Ver perfil
                  </button>
                  <button className="w-full px-3 py-2 text-sm text-left hover:bg-gray-100">
                    Ajustar pontos
                  </button>
                  {member.role === 'member' && (
                    <button className="w-full px-3 py-2 text-sm text-left hover:bg-gray-100">
                      Tornar admin
                    </button>
                  )}
                  <button className="w-full px-3 py-2 text-sm text-left text-red-600 hover:bg-red-50">
                    Remover
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
