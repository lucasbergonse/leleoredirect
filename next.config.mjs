/** @type {import('next').NextConfig} */

// Política de conteúdo em modo report-only: registra violações no console
// sem risco de quebrar a página em produção.
const contentSecurityPolicy = [
  "default-src 'self'",
  "img-src 'self' data: blob:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com",
  "font-src 'self' data:",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ')

const securityHeaders = [
  // Impede o navegador de "adivinhar" o tipo de arquivo (evita XSS via upload/asset).
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Não vaza a URL completa da página para sites externos ao clicar nos links.
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Força HTTPS por 2 anos, impedindo interceptação da conexão.
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
  // Bloqueia que terceiros embutam a página em iframe para roubar cliques
  // dos links de cadastro (clickjacking).
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  // Desliga recursos sensíveis do dispositivo, que esta página não utiliza.
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
  { key: 'Content-Security-Policy-Report-Only', value: contentSecurityPolicy },
]

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Não expõe informações do servidor na resposta.
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
