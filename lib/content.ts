// All page copy lives here. Edit this file to change the landing page.

export const site = {
  org: "Studio One",
  name: "Buildathon",
  edition: "2026",
  intro: "One week of online hacking, then one day to build it live.",
  dateLine: "12 – 26 December 2026",
  // Short, formal date for the hero and banners.
  dateDisplay: "December 12–26, 2026",
  provisional: "All dates, venue and prizes are provisional and may change.",
  // Shown in the top bar and llms.txt.
  registrationDeadline: "20 Dec", // extended from 19 Dec; portals close 11:59 PM IST
  // Paste the real links here.
  registerUrl: "https://forms.gle/XpffuAsXmFkRS7FW7", // Google Form
  submitUrl: "https://forms.gle/zukiuRFkHS3NA7Ga9",
  // Registration and submission close here; after it the buttons show a closed state (see app/layout.tsx).
  closesAt: "2026-12-20T23:59:59+05:30",
  resultsDate: "23 Dec",
  // The leaderboard goes live (links appear, /leaderboard opens) at this moment.
  resultsAt: "2026-12-23T09:00:00+05:30",
  // Grand Finale: at this moment the hero's leaderboard button becomes "Submit your project" and opens this form.
  finaleSubmitAt: "2026-12-26T11:00:00+05:30",
  finaleSubmitUrl: "https://forms.studio1hq.com/f/GpWitHjv9Tg",
  venue: {
    short: "RERF, Barrackpore",
    name: "Regent Education and Research Foundation",
    area: "Barrackpore, Kolkata",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Regent+Education+and+Research+Foundation+Barrackpore+Kolkata",
  }, // Google Form: project submissions
  rulebookUrl: "/rulebook", // Rule book page on this site
  studioUrl: "https://www.studio1hq.com/", // Studio1 main website
  discordUrl: "https://discord.gg/cCbjnxVhzx", // Studio One Discord server
  // One Luma page takes both community partner and sponsor applications.
  partnerFormUrl: "https://luma.com/qspcxw8k", // Luma (community partners)
  sponsorFormUrl: "https://luma.com/qspcxw8k", // Luma (sponsors)
  primaryCta: { label: "Register", href: "https://forms.gle/XpffuAsXmFkRS7FW7" },
  url: "www.buildathon.studio1hq.com",
  // The live address of this site, used for search, social previews and llms.txt.
  // Change it to the real deployed URL (no trailing slash).
  siteUrl: "https://www.buildathon.studio1hq.com",
  description:
    "Buildathon 2026 by Studio1 (Studio One): a free, hybrid hackathon in Kolkata, West Bengal, for teams of two. Hack online from 12 to 20 December 2026, then shortlisted teams build and demo live in Kolkata on 26 December 2026.",
  keywords: [
    "Buildathon",
    "Buildathon 2026",
    "Studio1",
    "Studio One",
    "hackathon",
    "hackathon 2026",
    "hackathon India",
    "online hackathon",
    "hybrid hackathon",
    "student hackathon",
    "free hackathon",
    "December 2026 hackathon",
    "build event",
    "AI hackathon",
    "hackathon Kolkata",
    "hackathon in Kolkata",
    "Kolkata hackathon 2026",
    "hackathon in Kolkata December 2026",
    "tech events in Kolkata",
    "coding competition Kolkata",
    "student hackathon Kolkata",
    "college hackathon Kolkata",
    "developer events Kolkata",
    "hackathon West Bengal",
    "Bengal hackathon",
    "hackathon Kolkata 2026 free",
  ],
  contact: "community@studio1hq.com",
};

export const nav = [
  { label: "About", href: "/2026#about" },
  { label: "Timeline", href: "/2026#timeline" },
  { label: "Judges", href: "/2026#judges" },
  { label: "Sponsors", href: "/2026#sponsors" },
  { label: "Partners", href: "/community-partners" },
];

export const facts = [
  { v: "Hybrid", k: "Online round + final day", icon: "laptop" },
  { v: "2", k: "Members per team", icon: "team" },
  { v: "Offline", k: "RERF, Barrackpore", icon: "pin" },
  { v: "₹20K+", k: "Prizes, swag & careers", icon: "coins" },
];

// From "Build with Studio1.xlsx"
// Prizes & perks (from the budget sheet). Amounts stay "to be revealed" until announced.
export const prizes = {
  total: "₹20,000+",
  totalLabel: "In prizes, goodies, swag, mementos, meals and more",
  note: "Full prize pool to be revealed soon",
  items: [
    { title: "Cash prizes", body: "Winner, 1st and 2nd runner-up", tag: "To be revealed", icon: "coins" },
    { title: "Goodies & swag", body: "Free for every finalist", tag: "Free", icon: "shirt" },
    { title: "Meals", body: "Food all through the final day", tag: "Final day", icon: "pizza" },
    { title: "Sponsor gifts", body: "From Geniffy, Taku and our partners", tag: "To be revealed", icon: "gift" },
    { title: "Mementos", body: "For the top three teams", tag: "Top 3", icon: "medal" },
  ],
};

// Homepage: the welcome block under the hero.
export const welcome = {
  lead: "Compete with the sharpest builders around you. Whatever you are building towards, this is one room you do not want to miss.",
  prize: { amount: "₹20,000+", label: "Prize pool", detail: "In credits, goodies, swag, prizes, careers and more" },
};

// Homepage: the three format cards.
export const rounds = [
  { k: "Round 1", mode: "Online", title: "One-week online build", date: "12 – 20 Dec", body: "Every registered team builds from anywhere and submits by 20 December (extended)." },
  { k: "Round 2", mode: "Offline", title: "Buildathon day", date: "26 Dec", body: "The top teams build from 10 AM to 4 PM, then the closing ceremony at 5 PM." },
];

// Homepage: the Buildathon day flow. Building runs 10 AM to 4 PM, closing ceremony at 5 PM; lunch is the one meal served.
export const buildDay = {
  date: "26 December 2026",
  hours: "10 AM – 4 PM · Closing ceremony 5 PM",
  note: "Timings are provisional and may change.",
  items: [
    { from: "10:00", to: "10:30", title: "Registration and check-in", icon: "pin" },
    { from: "10:30", to: "11:00", title: "Inauguration", icon: "star" },
    { from: "11:00", to: "16:00", title: "Hack time", icon: "laptop" },
    { from: "12:00", title: "First judging and feedback round", icon: "bulb" },
    { from: "13:00", to: "13:45", title: "Lunch break", meal: true, icon: "pizza" },
    { from: "16:00", title: "Project submission closes", icon: "upload" },
    { from: "16:00", to: "17:00", title: "Final judging", icon: "medal" },
    { from: "17:00", to: "onwards", title: "Closing ceremony", body: "Winner announcements and prize distribution", icon: "trophy" },
  ],
};

export const timeline = [
  { date: "10 Dec", title: "Registrations open", body: "Sign up your team of two.", icon: "rocket" },
  { date: "12 – 20 Dec", title: "Online build round", body: "Build from anywhere, all week.", icon: "laptop" },
  { date: "20 Dec", title: "Submissions close", body: "Extended: submit by 20 December, 11:59 PM IST.", icon: "upload" },
  { date: "20 – 22 Dec", title: "Project evaluation", body: "Judges review every submission.", icon: "star" },
  { date: "23 Dec", title: "Top teams announced", body: "Shortlisted teams hear from us.", icon: "check" },
  { date: "26 Dec", title: "Buildathon day", body: "Build and demo live at the venue.", icon: "trophy" },
];

export const agenda = [
  {
    title: "Online round",
    date: "12 – 20 December",
    icon: "cursor",
    items: [
      ["Mode", "Online, anywhere"],
      ["Build", "Open-source project"],
      ["Due", "Submit by 20 Dec (extended)"],
    ],
  },
  {
    title: "Evaluation",
    date: "20 – 23 December",
    icon: "calendar",
    items: [
      ["Judging", "20 – 22 Dec"],
      ["Results", "23 Dec"],
      ["Next", "Shortlist announced"],
    ],
  },
  {
    title: "Final day",
    date: "26 December",
    icon: "trophy",
    items: [
      ["Time", "10 AM – 5 PM"],
      ["Venue", "RERF, Barrackpore"],
      ["Then", "Demos & closing"],
    ],
  },
];

export type Person = { name: string; role: string; org?: string; photo?: string };

// Judges with a photo are shown; the rest are blurred "to be revealed" cards.
export const judges: Person[] = [
  {
    name: "Supratim Dhara",
    role: "CTO & Co-founder",
    org: "BechoHub",
    photo: "/judges/supratim-dhara.webp",
  },
  {
    name: "Sagnik Pramanik",
    role: "Forward Deployed Engineer",
    org: "sync. labs (YC W24)",
    photo: "/judges/sagnik-pramanik.webp",
  },
  {
    name: "Srishti Majumder",
    role: "Packaged App Development Analyst",
    org: "Accenture",
    photo: "/judges/srishti-majumder.webp",
  },
  {
    name: "Sulagna Ghosh",
    role: "Solution Engineer & PJM",
    org: "CreoWis",
    photo: "/judges/sulagna-ghosh.webp",
  },
  {
    name: "Ankush Agarwala",
    role: "Software Engineer",
    org: "EY GDS",
    photo: "/judges/ankush-agarwala.webp",
  },
  {
    name: "Dr. Kumaresh Halder",
    role: "Assistant Professor & IIC Convener",
    org: "Regent Education and Research Foundation",
    photo: "/judges/kumaresh-halder.webp",
  },
];

export const mentors: Person[] = [
  { name: "To be announced", role: "Mentor" },
  { name: "To be announced", role: "Mentor" },
  { name: "To be announced", role: "Mentor" },
];

// Sponsor logos live in /public/sponsors. `logoText` sets a wordmark beside a
// symbol-only logo. `link` is where a logo click goes when the sponsor has a
// dub.sh short link (clicks counted in Studio1's Dub workspace); `href` stays the
// sponsor's own site for llms.txt and search data.
export const sponsors: { name: string; href?: string; link?: string; logo?: string; logoText?: string; tier: "main" | "partner" | "community" }[] = [
  { name: "Geniffy", href: "https://geniffy.com/", link: "https://dub.sh/geniffy", logo: "/sponsors/geniffy.webp", tier: "main" },
  { name: "Taku", href: "https://taku.ai/", link: "https://dub.sh/taku", logo: "/sponsors/taku.svg", tier: "partner" },
  { name: "Future AGI", href: "https://futureagi.com/", link: "https://dub.sh/fagi", logo: "/sponsors/futureagi.svg", tier: "partner" },
  // Community partners (applications via the Luma form). No links on these tiles.
  { name: "React Kolkata", logo: "/sponsors/reactkolkata.webp", tier: "community" },
  { name: "Caltech Circle", logo: "/sponsors/caltech-circle-logo.webp", tier: "community" },
  { name: "GDG on Campus FIEM", logo: "/sponsors/gdg-on-campus-fiem.webp", tier: "community" },
  { name: "NexBuildOn Community", logo: "/sponsors/nexbuildon-community.webp", tier: "community" },
  { name: "ACM Student Chapter FIEM", logo: "/sponsors/fiem-acm-student-chapter.webp", tier: "community" },
  { name: "GDG on Campus GCELT", logo: "/sponsors/gdg-on-campus-gcelt.webp", tier: "community" },
  { name: "GDG on Campus RCCIIT", logo: "/sponsors/gdg-on-campus-rcciit.webp", tier: "community" },
  { name: "Titanium Robotics Community", logo: "/sponsors/titanium-robotics-community.webp", tier: "community" },
  { name: "C0DE", logo: "/sponsors/c0de.webp", tier: "community" },
  { name: "Coding Club JISCE", logo: "/sponsors/coding-club-jisce.webp", tier: "community" },
  { name: "IEI Students' Chapter CSE", logo: "/sponsors/iei-students-chapter-cse.webp", tier: "community" },
  { name: "HackerRank Campus Crew AEC", logo: "/sponsors/hackerrank-campus-crew-aec.webp", tier: "community" },
  { name: "GDG on Campus MSIT", logo: "/sponsors/gdg-on-campus-msit.webp", tier: "community" },
  { name: "GDG on Campus TIU", logo: "/sponsors/gdg-on-campus-tiu.webp", tier: "community" },
  { name: "The Code Bird", logo: "/sponsors/the-code-bird.webp", tier: "community" },
  { name: "IEI Students' Chapter ECE", logo: "/sponsors/iei-students-chapter-ece.webp", tier: "community" },
  { name: "RCCTechZ RCCIIT", logo: "/sponsors/rcctechz-rcciit.webp", tier: "community" },
  { name: "ByteMonk GCECT", logo: "/sponsors/bytemonk-gcect.webp", tier: "community" },
  { name: "HackTropica", logo: "/sponsors/hacktropica.webp", tier: "community" },
  { name: "IEEE SB AOT", logo: "/sponsors/ieee-sb-aot.webp", tier: "community" },
  { name: "GDG on Campus KGEC", logo: "/sponsors/gdg-on-campus-kgec.webp", tier: "community" },
  { name: "InnovateX Engineers Community", logo: "/sponsors/innovatex-engineers-community.webp", tier: "community" },
  { name: "GDG on Campus IEM", logo: "/sponsors/gdg-on-campus-iem.webp", tier: "community" },
  { name: "CommitX", logo: "/sponsors/commitx.webp", tier: "community" },
];
export const tierLabel = { main: "Elite sponsor", partner: "Partner", community: "Community partner" } as const;

export const partnerPerks = [
  { title: "Reach", body: "Your community featured on the site and socials.", icon: "heart" },
  { title: "Access", body: "Seats for your members at the final day.", icon: "star" },
  { title: "Credit", body: "Logo and shout-outs at the closing ceremony.", icon: "trophy" },
];

export const sponsorPerks = [
  { title: "Reach", body: "Your brand in front of developers shipping open source.", icon: "heart" },
  { title: "Talent", body: "Meet the builders and see their work before you hire.", icon: "star" },
  { title: "Adoption", body: "Teams build real products on your tools and APIs.", icon: "trophy" },
];

export const sponsorCta = {
  text: "Want to support open source builders? We'd love to have you on board.",
  label: "Become a sponsor",
  href: "/sponsors",
};

export const faq = [
  { q: "Who can take part?", a: "Students, professionals and hobbyists, in teams of two." },
  { q: "Is it free?", a: "Yes. Registration is free." },
  { q: "How does the hybrid format work?", a: "The first round is online from 12 to 20 December. Shortlisted teams build live on 26 December." },
  { q: "Where is the final day?", a: "At Regent Education and Research Foundation (RERF), Barrackpore, Kolkata, on 26 December, from 10 AM with the closing ceremony at 5 PM." },
  { q: "How do I submit my project?", a: "Submissions are live. Submit your project through the form linked from the Submit your project button on the site, by 20 December, 11:59 PM IST. The deadline has been extended from 19 December." },
  { q: "What are the problem statements?", a: "Six tracks: healthcare, retail, education, agriculture, developer tools and open innovation. Full briefs are on the problem statements page." },
  { q: "Is Studio1 hiring?", a: "Yes. Studio1 is hiring, and the Buildathon is a great way to show us what you can build." },
];

// Brand kit: downloadable files in /public/brand-kit (shown in the footer).
export const brandKit = [
  { name: "Buildathon logo", meta: "PNG · transparent", file: "/brand-kit/buildathon-logo.png" },
  { name: "Buildathon icon", meta: "PNG · transparent", file: "/brand-kit/buildathon-icon.png" },
  { name: "Studio1 logo", meta: "SVG · vector", file: "/brand-kit/studio1-logo.svg" },
];

// Project presentation template, offered on /brand-kit.
export const deck = {
  name: "Presentation template",
  meta: "7 slides · PPTX and PDF",
  preview: "/brand-kit/presentation-template-preview.jpg",
  pptx: "/brand-kit/Buildathon-2026-Presentation-Template.pptx",
  pdf: "/brand-kit/Buildathon-2026-Presentation-Template.pdf",
  guidelines: [
    "Seven slides at most: cover, problem, solution, how it works, demo, impact, team. Present in five minutes.",
    "Keep the Buildathon and Studio1 logos on every slide, unchanged.",
    "Opens in PowerPoint, Keynote and Google Slides. In Canva, choose Import file and upload the PPTX.",
    "Set in Figtree and Geist Pixel Square, both free. Install them to edit on any computer.",
    "Each slide's speaker notes say what goes there. Submit your final deck as a PDF.",
  ],
};
