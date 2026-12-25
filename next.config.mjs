/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ""
const staticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true"

const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  ...(staticExport ? { output: "export" } : {}),
  ...(basePath ? { basePath, assetPrefix: `${basePath}/`, trailingSlash: true } : {}),
  images: {
    unoptimized: true,
  },
}

export default nextConfig
