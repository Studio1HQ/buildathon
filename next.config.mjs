/** @type {import('next').NextConfig} */
const nextConfig = {
  // Preview/check builds can use a separate folder (NEXT_DIST_DIR=.next-check)
  // so they never overwrite the .next folder a running `next dev` is using.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // The New Year's Hack is the main page: its short links and its old address lead there.
  async redirects() {
    return [
      { source: "/nyh", destination: "/", permanent: false },
      { source: "/new-years-hack", destination: "/", permanent: false },
      // the pages of the hack moved here for good
      { source: "/hack2", destination: "/", permanent: true },
      { source: "/hack2/:page(card|pull-the-plug|break-in)", destination: "/:page", permanent: true },
    ];
  },
};
export default nextConfig;
