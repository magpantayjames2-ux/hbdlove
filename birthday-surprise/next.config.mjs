/** @type {import('next').NextConfig} */
const nextConfig = {
  // The optimizer cannot read PIN-locked files, so photos are served directly.
  images: { unoptimized: true },
};
export default nextConfig;
