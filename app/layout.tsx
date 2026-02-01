import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Family Points - Sistema de Recompensas Familiar',
  description: 'Gerencie tarefas e recompensas da sua família de forma divertida e gamificada!',
  keywords: ['família', 'pontos', 'recompensas', 'tarefas', 'gamificação'],
  authors: [{ name: 'Family Points Team' }],
  manifest: '/manifest.json',
  themeColor: '#10B981',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster 
          position="top-center" 
          richColors 
          closeButton
          toastOptions={{
            duration: 4000,
          }}
        />
      </body>
    </html>
  )
}
