/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gambar statis, tanpa Image Optimization Vercel (kuota tim habis Okt 2026 → URL /_next/image dibalas 402).
  // Varian WebP ada di public/_img/ dan dipetakan image-loader.js lewat image-manifest.json.
  // Setiap menambah/mengganti gambar di public/, jalankan ulang: node scripts/static-images.mjs .
  images: {
    loader: 'custom',
    loaderFile: './image-loader.js',
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  async headers() {
    return [{ source: '/_img/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] }]
  },
  // /produk dulu satu halaman produk tunggal; kini katalog ada di /koleksi.
  async redirects() {
    return [
      { source: '/produk', destination: '/koleksi', permanent: true },
      // Foto ini sudah diganti, tetapi Google masih mencari berkas lamanya: arahkan ke foto penggantinya.
      { source: '/images/p2.jpg', destination: '/images/produk/bullet.webp', permanent: true },
      { source: '/images/p3.jpg', destination: '/images/produk/duo.webp', permanent: true },
      { source: '/images/p4.jpg', destination: '/images/produk/kit.webp', permanent: true },
      { source: '/images/p5.jpg', destination: '/images/produk/set.webp', permanent: true },
      { source: '/images/p7.jpg', destination: '/images/produk/wand.webp', permanent: true },
      { source: '/images/p8.jpg', destination: '/images/produk/remote.webp', permanent: true },
      { source: '/images/p14.jpeg', destination: '/images/produk/pelumas.webp', permanent: true },
    ]
  },
};

export default nextConfig;
