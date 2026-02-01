'use client'

import { useState } from 'react'
import { Plus, Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageContainer, PageHeader } from '@/components/layout/PageContainer'
import { RewardCard } from '@/components/recompensas/RewardCard'
import { PointsDisplayCard } from '@/components/pontos/PointsBadge'

// Mock data
const mockUserPoints = 1250

const mockRewards = [
  {
    id: '1',
    family_id: '1',
    title: '30 min de videogame',
    description: 'Meia hora de jogos eletrônicos no console ou computador',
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
    description: 'Você decide o que a família vai assistir juntos',
    cost: 100,
    image_url: null,
    quantity: null,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    family_id: '1',
    title: 'Passeio no shopping',
    description: 'Um passeio no shopping com lanche incluso',
    cost: 500,
    image_url: null,
    quantity: 2,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    family_id: '1',
    title: 'Brinquedo novo',
    description: 'Escolher um brinquedo de até R$50',
    cost: 1000,
    image_url: null,
    quantity: 1,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    family_id: '1',
    title: 'Dormir mais tarde no fim de semana',
    description: 'Pode ficar acordado até 23h no sábado',
    cost: 150,
    image_url: null,
    quantity: null,
    is_active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '6',
    family_id: '1',
    title: 'Pizza no jantar',
    description: 'A família pede pizza e você escolhe o sabor',
    cost: 300,
    image_url: null,
    quantity: null,
    is_active: true,
    created_at: new Date().toISOString(),
  },
]

export default function RecompensasPage() {
  const [redeemingReward, setRedeemingReward] = useState<string | null>(null)

  const handleRedeem = async (rewardId: string) => {
    setRedeemingReward(rewardId)
    // TODO: Implement reward redemption with Supabase
    console.log('Redeeming reward:', rewardId)
    setTimeout(() => setRedeemingReward(null), 1000)
  }

  // Sort rewards by cost (affordable first)
  const sortedRewards = [...mockRewards].sort((a, b) => {
    const aCanAfford = mockUserPoints >= a.cost
    const bCanAfford = mockUserPoints >= b.cost
    if (aCanAfford && !bCanAfford) return -1
    if (!aCanAfford && bCanAfford) return 1
    return a.cost - b.cost
  })

  return (
    <PageContainer>
      <PageHeader
        title="Recompensas"
        description="Troque seus pontos por prêmios incríveis!"
        action={
          <Button className="gradient-points text-white">
            <Plus className="h-4 w-4 mr-2" />
            Nova Recompensa
          </Button>
        }
      />

      {/* Current Points */}
      <div className="mb-8">
        <PointsDisplayCard points={mockUserPoints} />
      </div>

      {/* Featured Reward */}
      {sortedRewards.length > 0 && mockUserPoints >= sortedRewards[0].cost && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            🎯 Próximo Resgate
          </h2>
          <RewardCard
            reward={sortedRewards.find((r) => mockUserPoints >= r.cost)!}
            currentPoints={mockUserPoints}
            variant="featured"
            onRedeem={() => handleRedeem(sortedRewards[0].id)}
            isRedeeming={redeemingReward === sortedRewards[0].id}
          />
        </div>
      )}

      {/* All Rewards */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">
          Todas as Recompensas
        </h2>
        
        {sortedRewards.length === 0 ? (
          <div className="text-center py-12">
            <Gift className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Nenhuma recompensa disponível</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sortedRewards.map((reward) => (
              <RewardCard
                key={reward.id}
                reward={reward}
                currentPoints={mockUserPoints}
                onRedeem={() => handleRedeem(reward.id)}
                isRedeeming={redeemingReward === reward.id}
              />
            ))}
          </div>
        )}
      </div>
    </PageContainer>
  )
}
