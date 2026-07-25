import { Ticket, Dice5, Trophy, Gem, Zap } from 'lucide-react'
import { HeroCard } from '@/components/hero-card'
import { LinkButton } from '@/components/link-button'

const links = [
  { label: 'LOTTU! CLIQUE AQUI E CADASTRE-SE!', href: 'https://lottu.com', icon: <Ticket className="size-5" strokeWidth={2.5} /> },
  { label: 'BINGOPLUS! CLIQUE AQUI E CADASTRE-SE!', href: 'https://bingoplus.com', icon: <Dice5 className="size-5" strokeWidth={2.5} /> },
  { label: 'BATEUBET! CLIQUE AQUI E CADASTRE-SE!', href: 'https://bateubet.com', icon: <Trophy className="size-5" strokeWidth={2.5} /> },
  { label: 'MEGABET! CLIQUE AQUI E CADASTRE-SE!', href: 'https://megabet.com', icon: <Gem className="size-5" strokeWidth={2.5} /> },
  { label: 'FLASHBET! CLIQUE AQUI E CADASTRE-SE!', href: 'https://flashbet.com', icon: <Zap className="size-5" strokeWidth={2.5} /> },
]

export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center bg-background px-4 py-8">
      <div className="flex w-full max-w-md flex-col">
        <HeroCard />

        <nav className="mt-16 flex flex-col gap-4" aria-label="Links de cadastro">
          {links.map((link) => (
            <LinkButton key={link.label} href={link.href} label={link.label} icon={link.icon} />
          ))}
        </nav>

        <footer className="mt-10 pb-6 text-center">
          <p className="text-xs text-muted-foreground text-balance">
            +18 | Jogue com responsabilidade. O jogo pode causar dependência.
          </p>
          <p className="mt-2 text-xs font-semibold text-gold">
            {'\u00A9'} {new Date().getFullYear()} LELEO
          </p>
        </footer>
      </div>
    </main>
  )
}
