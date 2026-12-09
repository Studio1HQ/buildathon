/** @type {import('next').NextConfig} */
const nextConfig = {
  // Preview/check builds can use a separate folder (NEXT_DIST_DIR=.next-check)
  // so they never overwrite the .next folder a running `next dev` is using.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};
export default nextConfig;
