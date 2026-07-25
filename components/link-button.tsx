import type { ReactNode } from 'react'

interface LinkButtonProps {
  href: string
  label: string
  icon: ReactNode
}

export function LinkButton({ href, label, icon }: LinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex w-full items-center gap-3 rounded-full bg-gradient-to-b from-gold to-gold-dark px-4 py-4 shadow-[0_6px_0_0_rgba(0,0,0,0.35)] transition-all duration-150 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0.5 active:shadow-[0_2px_0_0_rgba(0,0,0,0.35)]"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-foreground/90 text-gold shadow-inner">
        {icon}
      </span>
      <span className="flex-1 text-center text-sm font-bold uppercase tracking-wide text-primary-foreground sm:text-base">
        {label}
      </span>
      <span className="size-9 shrink-0" aria-hidden="true" />
    </a>
  )
}
