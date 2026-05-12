/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d1zk2x7mtoyb2b.cloudfront.net",
      },
    ],
  },
};
export default nextConfig;
