import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

interface LinkButtonProps {
  href: string
  name: string
  cta: string
  logo: string
  /** 'zoom' para PNGs com margem sobrando, 'contain' para marcas vetoriais sem margem */
  logoFit?: 'zoom' | 'contain'
}

export function LinkButton({ href, name, cta, logo, logoFit = 'zoom' }: LinkButtonProps) {
  const isContain = logoFit === 'contain'
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex w-full items-center gap-4 overflow-hidden rounded-full bg-gradient-to-b from-blue to-blue-dark p-2 pr-5 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.6)] ring-1 ring-inset ring-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(37,99,235,0.8)] active:translate-y-0 active:shadow-[0_4px_12px_-6px_rgba(37,99,235,0.6)]"
    >
      {/* brilho ao passar o mouse */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span
        className={`flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-sm ring-1 ring-inset ring-white/10 ${
          isContain ? 'bg-white p-3.5' : 'bg-background'
        }`}
      >
        <Image
          src={logo || "/placeholder.svg"}
          alt={`Logo ${name}`}
          width={240}
          height={240}
          className={isContain ? 'size-full object-contain' : 'size-full scale-[2.2] object-cover'}
        />
      </span>
      <span className="flex min-w-0 flex-1 flex-col text-left">
        <span className="font-display text-lg italic leading-tight tracking-wide text-white">
          {name}
        </span>
        <span className="text-xs font-medium text-white/80">{cta}</span>
      </span>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-200 group-hover:translate-x-0.5">
        <ArrowRight className="size-4" strokeWidth={2.75} />
      </span>
    </a>
  )
}
