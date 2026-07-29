/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gera HTML/CSS/JS estáticos na pasta `out`, prontos para o Cloudflare.
  // Os headers de segurança ficam em `public/_headers`, pois a função
  // headers() do Next não é aplicada em builds estáticos.
  output: 'export',

  typescript: {
    ignoreBuildErrors: true,
  },

  // Obrigatório no export: não existe servidor para otimizar imagens.
  images: {
    unoptimized: true,
  },

  // Gera /pasta/index.html, o que evita redirecionamentos no Cloudflare.
  trailingSlash: true,

  // Não expõe informações do servidor na resposta.
  poweredByHeader: false,
}

export default nextConfig
