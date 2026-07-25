import { Send, MessageCircle, Gamepad2, Tv, Play, Dices, Trophy, Target } from 'lucide-react'
import { HeroCard } from '@/components/hero-card'
import { LinkButton } from '@/components/link-button'

const links = [
  { label: 'GRUPO DE TELEGRAM', href: 'https://t.me/+Z9mvEjvlGfAwMDQx', icon: <Send className="size-5" strokeWidth={2.5} /> },
  { label: 'GRUPO DE WHATSAPP', href: 'https://whatsapp.com/channel/0029Vb6b1Mh002T5115pjX2W', icon: <MessageCircle className="size-5" strokeWidth={2.5} /> },
  { label: 'DISCORD', href: 'https://discord.gg/kEebJu7S5M', icon: <Gamepad2 className="size-5" strokeWidth={2.5} /> },
  { label: 'TWITCH', href: 'https://twitch.tv', icon: <Tv className="size-5" strokeWidth={2.5} /> },
  { label: 'YOUTUBE', href: 'https://youtube.com/@leleofn', icon: <Play className="size-5" strokeWidth={2.5} /> },
  { label: 'BETGORILLAS! CLIQUE AQUI E CADASTRE-SE!', href: 'https://betgorillas.kr3w.gg/leleoz', icon: <Trophy className="size-5" strokeWidth={2.5} /> },
  { label: 'BETBUFFALOS! CLIQUE AQUI E CADASTRE-SE!', href: 'https://betbuffalos.kr3w.gg/leleoz', icon: <Dices className="size-5" strokeWidth={2.5} /> },
  { label: 'PINBET! CLIQUE AQUI E CADASTRE-SE!', href: 'https://pinbet.kr3w.gg/leleoz', icon: <Target className="size-5" strokeWidth={2.5} /> },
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
