import Image from 'next/image'
import { ChevronDown } from 'lucide-react'

export function HeroCard() {
  return (
    <div className="relative w-full">
      {/* Foto principal */}
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-white/5 bg-card">
        <Image
          src="/leleo.png"
          alt="LELEO"
          fill
          priority
          sizes="(max-width: 640px) 100vw, 480px"
          className="object-cover object-top"
        />
      </div>

      {/* Faixa dourada sobreposta */}
      <div className="absolute inset-x-4 -bottom-6 flex items-center gap-3 rounded-3xl bg-gradient-to-b from-gold to-gold-dark px-5 py-4 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] sm:inset-x-8">
        <span className="font-display text-4xl italic leading-none tracking-tight text-primary-foreground sm:text-5xl">
          LELEO
        </span>
        <span className="h-10 w-px shrink-0 bg-primary-foreground/40" aria-hidden="true" />
        <div className="flex-1 text-primary-foreground">
          <p className="text-[11px] font-semibold italic leading-tight sm:text-xs">
            {'\u{1F51E} Pratique o jogo responsável'}
          </p>
          <p className="text-[11px] font-semibold italic leading-tight sm:text-xs">
            Jogue com responsabilidade!
          </p>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-gold">
          <ChevronDown className="size-5" strokeWidth={3} />
        </span>
      </div>
    </div>
  )
}
