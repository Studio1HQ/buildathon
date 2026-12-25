/** @type {import('next').NextConfig} */
const nextConfig = {
  // Preview/check builds can use a separate folder (NEXT_DIST_DIR=.next-check)
  // so they never overwrite the .next folder a running `next dev` is using.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Short links for the New Year's Hack landing page.
  async redirects() {
    return [
      { source: "/nyh", destination: "/newyearhack", permanent: false },
      { source: "/new-years-hack", destination: "/newyearhack", permanent: false },
    ];
  },
};
export default nextConfig;
