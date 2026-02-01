import { Star } from 'lucide-react'
import Link from 'next/link'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-violet-50 flex flex-col">
      {/* Header */}
      <header className="p-6">
        <Link href="/" className="flex items-center gap-2 w-fit">
          <Star className="h-8 w-8 text-emerald-500 fill-emerald-500" />
          <span className="text-2xl font-bold text-gray-800">Family Points</span>
        </Link>
      </header>
      
      {/* Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="p-6 text-center text-sm text-gray-500">
        © 2024 Family Points. Feito com 💚 para famílias.
      </footer>
    </div>
  )
}
