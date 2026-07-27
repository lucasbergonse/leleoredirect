import Image from 'next/image'

export function HeroCard() {
  return (
    <div className="relative w-full pb-8">
      {/* halo atrás da foto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[2rem] bg-blue/20 blur-2xl"
      />

      {/* Foto principal */}
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-white/10 bg-card shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)]">
        <Image
          src="/leleo.png"
          alt="LELEO"
          fill
          priority
          sizes="(max-width: 640px) 100vw, 480px"
          className="object-cover object-top"
        />
      </div>

      {/* Faixa inferior sobreposta */}
      <div className="absolute inset-x-4 bottom-0 flex items-center gap-3 rounded-2xl bg-gradient-to-b from-blue to-blue-dark px-5 py-3.5 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] ring-1 ring-inset ring-white/10 sm:inset-x-8">
        <span className="font-display text-3xl italic leading-none tracking-tight text-white sm:text-4xl">
          LELEO
        </span>
        <span className="h-9 w-px shrink-0 bg-white/40" aria-hidden="true" />
        <div className="flex-1 text-white">
          <p className="text-[11px] font-semibold italic leading-tight sm:text-xs">
            {'\u{1F51E} Pratique o jogo responsável'}
          </p>
          <p className="text-[11px] font-semibold italic leading-tight sm:text-xs">
            Jogue com responsabilidade!
          </p>
        </div>
      </div>
    </div>
  )
}
