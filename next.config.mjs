/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compiler: {
    styledComponents: true,
  },
  images: {
    remotePatterns: [new URL("http://127.0.0.1/**")],
  },
};

export default nextConfig;
