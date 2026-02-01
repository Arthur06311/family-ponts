import { Header } from '@/components/layout/Header'
import { BottomNav } from '@/components/layout/BottomNav'

// Mock user data - em produção virá do Supabase
const mockUser = {
  name: 'João Silva',
  avatar_url: null,
  points: 1250,
  role: 'admin' as const,
}

const mockFamilyName = 'Família Silva'

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={mockUser} familyName={mockFamilyName} />
      {children}
      <BottomNav />
    </div>
  )
}
