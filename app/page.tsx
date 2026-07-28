import { ShieldCheck } from 'lucide-react'
import { HeroCard } from '@/components/hero-card'
import { LinkButton } from '@/components/link-button'

const links = [
  { name: 'BETGORILLAS', cta: 'Clique aqui e cadastre-se!', href: 'https://betgorillas.kr3w.gg/leleoz', logo: '/betgorillas.png' },
  { name: 'BETBUFFALOS', cta: 'Clique aqui e cadastre-se!', href: 'https://betbuffalos.kr3w.gg/leleoz', logo: '/betbufallos.png' },
  { name: 'PINBET', cta: 'Clique aqui e cadastre-se!', href: 'https://pinbet.kr3w.gg/leleoz', logo: '/pinbet.png' },
  {
    name: 'DISCORD',
    cta: 'Entre em nossa comunidade e faça parte dos sorteios diários de bancas!',
    href: 'https://discord.gg/nS2q6uR5y9',
    logo: '/discord.svg',
    logoFit: 'contain' as const,
  },
  {
    name: 'WHATSAPP',
    cta: 'Entre no canal oficial e fique por dentro de todas as novidades.',
    href: 'https://whatsapp.com/channel/0029Vb6b1Mh002T5115pjX2W',
    logo: '/whatsapp.svg',
    logoFit: 'contain' as const,
  },
]

export default function Page() {
  return (
    <main className="relative flex min-h-svh flex-col items-center overflow-hidden bg-background px-4 py-10">
      {/* brilho ambiente sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 size-[600px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-blue/10 blur-[120px]"
      />

      <div className="relative flex w-full max-w-md flex-col items-center">
        {/* Foto no topo */}
        <HeroCard />

        {/* Selo + título centralizados */}
        <span className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-blue/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue ring-1 ring-inset ring-blue/30">
          <ShieldCheck className="size-3.5" strokeWidth={2.5} />
          Links oficiais
        </span>

        <p className="mt-4 max-w-sm text-center text-sm leading-relaxed text-muted-foreground text-pretty">
          Escolha uma das plataformas parceiras abaixo, cadastre-se em segundos e jogue com responsabilidade.
        </p>

        {/* Botões centralizados */}
        <nav className="mt-7 flex w-full flex-col gap-3.5" aria-label="Links de cadastro">
          {links.map((link) => (
            <LinkButton
              key={link.name}
              href={link.href}
              name={link.name}
              cta={link.cta}
              logo={link.logo}
              logoFit={link.logoFit}
            />
          ))}
        </nav>

        <p className="mt-8 text-center text-xs leading-relaxed text-muted-foreground/80 text-pretty">
          +18 | Jogue com responsabilidade. O jogo pode causar dependência.
        </p>
      </div>
    </main>
  )
}
