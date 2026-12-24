/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a plain HTML site to ./out
  output: 'export',
  // /projects/slug/ -> out/projects/slug/index.html, which any static server resolves
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
