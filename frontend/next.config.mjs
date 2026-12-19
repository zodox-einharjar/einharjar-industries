/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  typescript: { ignoreBuildErrors: true },
  eslint:     { ignoreDuringBuilds: true },
  async redirects() {
    // Old URLs from the classic app and the /v2 trial, kept so bookmarks still work.
    // Not permanent, so browsers don't cache them if a page moves again.
    const moved = [
      ['/v2', '/'],
      ['/v2/:path*', '/:path*'],
      ['/availability', '/doctrines/manage'],
      ['/doctrines/:id(\\d+)', '/doctrines#doctrine-:id'],
      ['/fits', '/doctrines?view=fits'],
      ['/items', '/doctrines?view=items'],
      ['/shopping', '/buying'],
      ['/procurement', '/buying'],
      ['/import-recommendations', '/buying'],
      ['/pnl', '/inventory/sales'],
      ['/reprocessing', '/inventory/reprocess'],
      ['/market', '/'],
      ['/market/:type_id(\\d+)', '/items/:type_id'],
    ]
    return moved.map(([source, destination]) => ({ source, destination, permanent: false }))
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.evetech.net',
      },
    ],
  },
}

export default nextConfig
