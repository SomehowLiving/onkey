/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@onkey/sdk'],
  // The demo has no server code, so it builds to plain files in out/.
  output: 'export',
};

module.exports = nextConfig;
