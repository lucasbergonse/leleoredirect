import { Trophy, Dices, Target } from 'lucide-react'
import { HeroCard } from '@/components/hero-card'
import { LinkButton } from '@/components/link-button'

const links = [
  { label: 'BETGORILLAS! CLIQUE AQUI E CADASTRE-SE!', href: 'https://betgorillas.kr3w.gg/leleoz', icon: <Trophy className="size-5" strokeWidth={2.5} /> },
  { label: 'BETBUFFALOS! CLIQUE AQUI E CADASTRE-SE!', href: 'https://betbuffalos.kr3w.gg/leleoz', icon: <Dices className="size-5" strokeWidth={2.5} /> },
  { label: 'PINBET! CLIQUE AQUI E CADASTRE-SE!', href: 'https://pinbet.kr3w.gg/leleoz', icon: <Target className="size-5" strokeWidth={2.5} /> },
]

export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-background px-4 py-10">
      <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
        {/* Coluna esquerda: botões */}
        <section className="order-2 flex flex-col md:order-1" aria-label="Links de cadastro">
          <h1 className="font-display text-4xl italic tracking-tight text-foreground sm:text-5xl">
            LELEO
          </h1>
          <p className="mt-2 text-sm text-muted-foreground text-balance">
            Cadastre-se nas melhores plataformas e jogue com responsabilidade.
          </p>

          <nav className="mt-8 flex flex-col gap-4">
            {links.map((link) => (
              <LinkButton key={link.label} href={link.href} label={link.label} icon={link.icon} />
            ))}
          </nav>

          <p className="mt-8 text-xs text-muted-foreground text-balance">
            +18 | Jogue com responsabilidade. O jogo pode causar dependência.
          </p>
        </section>

        {/* Coluna direita: foto */}
        <div className="order-1 md:order-2">
          <HeroCard />
        </div>
      </div>
    </main>
  )
}
