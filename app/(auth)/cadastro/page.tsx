'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Mail, Lock, User, ArrowRight, Chrome, Users, Hash } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

type Step = 'account' | 'family'
type FamilyChoice = 'create' | 'join' | null

export default function CadastroPage() {
  const [step, setStep] = useState<Step>('account')
  const [familyChoice, setFamilyChoice] = useState<FamilyChoice>(null)
  const [isLoading, setIsLoading] = useState(false)
  
  // Form state
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [familyName, setFamilyName] = useState('')
  const [familyCode, setFamilyCode] = useState('')

  const handleAccountSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Validate and save account info
    setStep('family')
  }

  const handleFamilySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // TODO: Implement Supabase signup + family creation/join
    console.log('Signup:', { name, email, password, familyChoice, familyName, familyCode })
    setTimeout(() => setIsLoading(false), 1000)
  }

  const handleGoogleSignup = async () => {
    setIsLoading(true)
    // TODO: Implement Google OAuth
    console.log('Google signup')
    setTimeout(() => {
      setIsLoading(false)
      setStep('family')
    }, 1000)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">
          {step === 'account' ? 'Criar sua conta' : 'Sua Família'}
        </CardTitle>
        <CardDescription>
          {step === 'account' 
            ? 'Preencha seus dados para começar' 
            : 'Crie uma nova família ou entre em uma existente'
          }
        </CardDescription>
        
        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className={cn(
            'h-2 w-8 rounded-full transition-colors',
            step === 'account' ? 'bg-emerald-500' : 'bg-emerald-200'
          )} />
          <div className={cn(
            'h-2 w-8 rounded-full transition-colors',
            step === 'family' ? 'bg-emerald-500' : 'bg-gray-200'
          )} />
        </div>
      </CardHeader>
      
      <CardContent>
        {step === 'account' ? (
          <>
            <form onSubmit={handleAccountSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Seu nome"
                    className="pl-10"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    className="pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Mínimo 6 caracteres"
                    className="pl-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    required
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full gradient-primary text-white"
              >
                Continuar
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">Ou cadastre-se com</span>
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full"
              onClick={handleGoogleSignup}
              disabled={isLoading}
            >
              <Chrome className="mr-2 h-4 w-4" />
              Google
            </Button>

            <p className="mt-6 text-center text-sm text-gray-500">
              Já tem uma conta?{' '}
              <Link href="/login" className="text-emerald-600 font-semibold hover:underline">
                Entrar
              </Link>
            </p>
          </>
        ) : (
          <form onSubmit={handleFamilySubmit} className="space-y-6">
            {/* Family choice buttons */}
            {!familyChoice && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setFamilyChoice('create')}
                  className="w-full p-4 border-2 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition-colors text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                      <Users className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Criar nova família</p>
                      <p className="text-sm text-gray-500">Você será o administrador</p>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFamilyChoice('join')}
                  className="w-full p-4 border-2 rounded-xl hover:border-violet-500 hover:bg-violet-50 transition-colors text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-violet-100 flex items-center justify-center group-hover:bg-violet-200 transition-colors">
                      <Hash className="h-6 w-6 text-violet-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Entrar em uma família</p>
                      <p className="text-sm text-gray-500">Use o código de convite</p>
                    </div>
                  </div>
                </button>
              </div>
            )}

            {/* Create family form */}
            {familyChoice === 'create' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-emerald-600 mb-4">
                  <Users className="h-4 w-4" />
                  <span>Criando nova família</span>
                  <button 
                    type="button" 
                    onClick={() => setFamilyChoice(null)}
                    className="ml-auto underline text-gray-500 hover:text-gray-700"
                  >
                    Voltar
                  </button>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="familyName">Nome da Família</Label>
                  <Input
                    id="familyName"
                    type="text"
                    placeholder="Ex: Família Silva"
                    value={familyName}
                    onChange={(e) => setFamilyName(e.target.value)}
                    required
                  />
                  <p className="text-xs text-gray-500">
                    Você poderá convidar outros membros depois
                  </p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full gradient-primary text-white"
                  disabled={isLoading}
                >
                  {isLoading ? 'Criando...' : 'Criar Família'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}

            {/* Join family form */}
            {familyChoice === 'join' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-violet-600 mb-4">
                  <Hash className="h-4 w-4" />
                  <span>Entrando em uma família</span>
                  <button 
                    type="button" 
                    onClick={() => setFamilyChoice(null)}
                    className="ml-auto underline text-gray-500 hover:text-gray-700"
                  >
                    Voltar
                  </button>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="familyCode">Código da Família</Label>
                  <Input
                    id="familyCode"
                    type="text"
                    placeholder="Ex: ABC123"
                    value={familyCode}
                    onChange={(e) => setFamilyCode(e.target.value.toUpperCase())}
                    maxLength={6}
                    className="uppercase tracking-widest text-center text-lg font-mono"
                    required
                  />
                  <p className="text-xs text-gray-500">
                    Peça o código para o administrador da família
                  </p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full gradient-points text-white"
                  disabled={isLoading}
                >
                  {isLoading ? 'Entrando...' : 'Entrar na Família'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}
          </form>
        )}
      </CardContent>
    </Card>
  )
}
