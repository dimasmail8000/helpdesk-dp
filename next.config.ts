import type { NextConfig } from 'next'
import { networkInterfaces } from 'node:os'

// Saat pengujian dari ponsel, Next perlu mengenali IP LAN laptop sebagai
// development origin agar skrip React dan navigasi client tetap aktif.
const lanOrigins = Object.values(networkInterfaces())
  .flat()
  .filter((network): network is NonNullable<typeof network> => Boolean(network))
  .filter((network) => network.family === 'IPv4' && !network.internal)
  .map((network) => network.address)

const nextConfig: NextConfig = {
  allowedDevOrigins: ['localhost', '127.0.0.1', ...lanOrigins],
  // Foto profil dibatasi 5 MB. Sisanya memberi ruang bagi metadata multipart.
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:3000', '127.0.0.1:3000', ...lanOrigins.map((origin) => `${origin}:3000`)],
      bodySizeLimit: '6mb',
    },
  },
  // Sembunyikan badge Next.js yang hanya dipakai saat pengembangan lokal.
  devIndicators: false,
  images: { loader: 'custom', loaderFile: './lib/image-loader.ts' },
}
export default nextConfig
