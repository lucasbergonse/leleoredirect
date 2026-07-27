import { Trophy, Dices, Target, ShieldCheck } from 'lucide-react'
import { HeroCard } from '@/components/hero-card'
import { LinkButton } from '@/components/link-button'

const links = [
  { name: 'BETGORILLAS', cta: 'Clique aqui e cadastre-se!', href: 'https://betgorillas.kr3w.gg/leleoz', icon: <Trophy className="size-5" strokeWidth={2.5} /> },
  { name: 'BETBUFFALOS', cta: 'Clique aqui e cadastre-se!', href: 'https://betbuffalos.kr3w.gg/leleoz', icon: <Dices className="size-5" strokeWidth={2.5} /> },
  { name: 'PINBET', cta: 'Clique aqui e cadastre-se!', href: 'https://pinbet.kr3w.gg/leleoz', icon: <Target className="size-5" strokeWidth={2.5} /> },
]

export default function Page() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background px-4 py-10">
      {/* brilho ambiente sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue/10 blur-[120px]"
      />

      <div className="relative grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* Coluna esquerda: botões */}
        <section className="order-2 flex flex-col md:order-1" aria-label="Links de cadastro">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-blue/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue ring-1 ring-inset ring-blue/30">
            <ShieldCheck className="size-3.5" strokeWidth={2.5} />
            Links oficiais
          </span>

          <h1 className="mt-4 font-display text-5xl italic tracking-tight text-foreground sm:text-6xl">
            LELEO
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
            Escolha uma das plataformas parceiras abaixo, cadastre-se em segundos e jogue com responsabilidade.
          </p>

          <nav className="mt-8 flex flex-col gap-3.5">
            {links.map((link) => (
              <LinkButton key={link.name} href={link.href} name={link.name} cta={link.cta} icon={link.icon} />
            ))}
          </nav>

          <p className="mt-8 text-xs leading-relaxed text-muted-foreground/80 text-pretty">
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
