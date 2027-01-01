/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  // ホームディレクトリの lockfile をプロジェクトルートと誤認しないようにする
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    agentUpgrade: 'security',
  },
}

module.exports = nextConfig
