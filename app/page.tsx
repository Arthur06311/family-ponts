import Link from 'next/link'
import { ArrowRight, Star, Trophy, Users, CheckCircle2, Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-violet-50">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="h-8 w-8 text-emerald-500 fill-emerald-500" />
            <span className="text-2xl font-bold text-gray-800">Family Points</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Entrar</Button>
            </Link>
            <Link href="/cadastro">
              <Button className="gradient-primary text-white">
                Começar Grátis
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Transforme tarefas em
            <span className="gradient-primary bg-clip-text text-transparent"> diversão</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Sistema de recompensas familiar que engaja toda a família através da gamificação. 
            Complete tarefas, ganhe pontos e troque por recompensas!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/cadastro">
              <Button size="lg" className="gradient-primary text-white text-lg px-8">
                Criar Família
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Já tenho conta
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">
          <FeatureCard
            icon={<CheckCircle2 className="h-12 w-12 text-emerald-500" />}
            title="Tarefas Divertidas"
            description="Crie tarefas com pontos personalizados. Quanto mais difícil, mais pontos!"
          />
          <FeatureCard
            icon={<Trophy className="h-12 w-12 text-amber-500" />}
            title="Rankings & Conquistas"
            description="Veja quem está no topo! Competição saudável entre os membros da família."
          />
          <FeatureCard
            icon={<Gift className="h-12 w-12 text-violet-500" />}
            title="Recompensas Incríveis"
            description="Troque pontos por recompensas definidas pela família. Desde tempo de tela até passeios!"
          />
        </div>

        {/* How it works */}
        <div className="mt-24">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Como funciona?
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <StepCard
              number={1}
              title="Crie sua família"
              description="Cadastre e convide os membros usando um código único."
            />
            <StepCard
              number={2}
              title="Defina tarefas"
              description="Pais criam tarefas com valores em pontos."
            />
            <StepCard
              number={3}
              title="Complete & ganhe"
              description="Filhos completam tarefas e acumulam pontos."
            />
            <StepCard
              number={4}
              title="Troque por prêmios"
              description="Use os pontos para resgatar recompensas!"
            />
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Pronto para transformar sua família?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Comece gratuitamente e veja a mágica acontecer!
            </p>
            <Link href="/cadastro">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                <Users className="mr-2 h-5 w-5" />
                Criar Minha Família
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 mt-16 border-t">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Star className="h-6 w-6 text-emerald-500 fill-emerald-500" />
            <span className="font-semibold text-gray-700">Family Points</span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2024 Family Points. Feito com 💚 para famílias.
          </p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border card-hover">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

function StepCard({
  number,
  title,
  description,
}: {
  number: number
  title: string
  description: string
}) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 rounded-full gradient-primary text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
        {number}
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  )
}
