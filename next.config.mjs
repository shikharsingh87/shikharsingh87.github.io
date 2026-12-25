/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export on production build (`npm run build` -> ./out); dev server runs cleanly without false-positive export checks.
  output: process.env.NODE_ENV === 'production' ? 'export' : undefined,
  // /projects/slug/ -> out/projects/slug/index.html, which any static server resolves
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
