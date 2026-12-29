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
      { source: "/newyearhack", destination: "/", permanent: true },
      { source: "/newyearhack/:page(pull-the-plug|break-in)", destination: "/:page", permanent: true },
      { source: "/hack2/:page(card|pull-the-plug|break-in)", destination: "/:page", permanent: true },
      // the Buildathon 2026 has its own part of the site; its old addresses are on posters, QR codes and posts
      { source: "/:old(2026|buildathon2026)", destination: "/buildathon-2026", permanent: true },
      { source: "/:page(leaderboard|hall-of-fame|problem-statements|rulebook|guide|sponsors|community-partners|badge|brand-kit)", destination: "/buildathon-2026/:page", permanent: true },
      { source: "/leaderboard/:winner", destination: "/buildathon-2026/leaderboard/:winner", permanent: true },
    ];
  },
};
export default nextConfig;
