/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  experimental: {
    // Fotos do painel: o navegador já comprime antes de enviar, mas várias
    // fotos de uma vez podem passar do limite padrão de 1 MB.
    serverActions: { bodySizeLimit: "30mb" },
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      { source: "/admin/(.*)", headers: [{ key: "Cache-Control", value: "no-store" }, { key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/images/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    ];
  },
  async redirects() {
    // Atalhos curtos/antigos → páginas novas (301)
    return [
      { source: "/calculadora", destination: "/calculadora-de-btus", permanent: true },
      { source: "/portfolio", destination: "/trabalhos-realizados", permanent: true },
      { source: "/orcamento", destination: "/contato", permanent: true },
    ];
  },
};

export default nextConfig;
