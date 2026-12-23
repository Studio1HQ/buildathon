// Leaderboard: the top 30 teams of the online round, scored out of 100.
// Fill in each team below in rank order (1 = first). Leave score as null until it is final:
// the page then shows "TBA" in its place ("Not scored" once published). Set published to true once the results are announced;
// that also lets search engines index /leaderboard. Update `updated` whenever you change the scores.

export type LeaderboardTeam = {
  team: string;
  members?: string; // e.g. "Asha & Rohan"
  project: string;
  track: string; // e.g. "Healthcare", "Developer tools"
  score: number | null; // out of 100
  url?: string; // the project's live site or demo, shown as "Visit website"
  repo?: string; // GitHub repo, linked as "View repo" when there is no url
  hostCollege?: boolean; // place reserved for the host college (RERF), outside the marks ranking
};

export const leaderboard: { published: boolean; announced: string; updated: string; teams: LeaderboardTeam[] } = {
  published: true,
  announced: "23 December",
  updated: "23 Dec 2026, 1:41 PM IST", // when the scores below were last changed
  teams: [
    { team: "Virtual Valley", project: "Security Valley", track: "Open innovation", score: 91, url: "https://security-valley.vercel.app", repo: "https://github.com/raunaksahahere/security-valley" },
    { team: "ZenCoders", project: "MindTrack AI", track: "Education", score: 91, url: "https://mindtrackai.cc.cd", repo: "https://github.com/srijeetcoder/mindtrack.ai" },
    { team: "TensorForge", project: "অঙ্ক AI (Anko AI)", track: "Education", score: 89, url: "https://ankoai.hillshield.in", repo: "https://github.com/abhinababyte/anko_ai" },
    { team: "Sentinels", project: "TabSync", track: "Retail", score: 88, url: "https://tabsync-ashen.vercel.app", repo: "https://github.com/srijan51/tabsync" },
    { team: "Vajraa", project: "KhetSaathi (ক্ষেতসাথী)", track: "Agriculture", score: 87, url: "https://khetsaathi-xi.vercel.app/", repo: "https://github.com/indra-dev404/khetsaathi" },
    { team: "void catalyst", project: "ReThink", track: "Education", score: 86, url: "https://re-think-lake.vercel.app/", repo: "https://github.com/avijit010325/rethink" },
    { team: "Rayozzz", project: "Foshol Khata", track: "Agriculture", score: 86, url: "https://foshol-khata.vercel.app/", repo: "https://github.com/thisisouvik/foshol-khata" },
    { team: "Qubits", project: "MyCureSync", track: "Healthcare", score: 86, url: "https://mycuresync.vercel.app/", repo: "https://github.com/koyelghosh/buildathon-2026" },
    { team: "noKomments!!", project: "Med Ledger", track: "Healthcare", score: 85, url: "https://med-ledger-app.vercel.app/", repo: "https://github.com/ghoshsoumya-ops/med_ledger" },
    { team: "Geeks", project: "Mnemo", track: "Open innovation", score: 84, url: "https://mnemo-nine-psi.vercel.app/", repo: "https://github.com/ayushi-stacks/mnemo" },
    { team: "Singularity", project: "ORION", track: "Dev tools", score: 84, url: "https://orion-ten-gamma.vercel.app/", repo: "https://github.com/8ernity/0ri0n" },
    { team: "Cyber Saiyans", project: "Chashir Khata", track: "Agriculture", score: 83, url: "https://t.me/chashir_khata_bot", repo: "https://github.com/atanu-root502/chashir-khata" },
    { team: "DangerX", project: "DigiKhata", track: "Retail", score: 83, url: "https://digikhata-tan.vercel.app/", repo: "https://github.com/sejalsoni30/digikhata" },
    { team: "Team RavenX", project: "SmritiX", track: "Education", score: 83, url: "https://smritix.ai.studio/", repo: "https://github.com/snix2007/smritix" },
    { team: "Team Android", project: "Foshole Sathi", track: "Agriculture", score: 81, url: "https://fsathi.pages.dev/", repo: "https://github.com/kpaul-create/foshole-sathi" },
    { team: "Team Nova", project: "MEMORA", track: "Dev tools", score: 81, url: "https://memora-9uiu.onrender.com", repo: "https://github.com/meghna-cs/memora" },
    { team: "Byte Me", project: "Canvas Atlas", track: "Education", score: 80, url: "https://canvas-atlas-demo.onrender.com", repo: "https://github.com/ayushpaul26/canvas_atlas_web" },
    { team: "Dr. Doom", project: "SwasthyaSetu", track: "Healthcare", score: 80, url: "https://swasthya-setu-eta.vercel.app", repo: "https://github.com/michaelannipaul/swasthyasetu" },
    { team: "khela sesh", project: "HealP", track: "Healthcare", score: 79, url: "https://heal-p.vercel.app/", repo: "https://github.com/arijit-mondal04/healp" },
    { team: "Hell Code", project: "Oryo", track: "Dev tools", score: 78, url: "https://oryo.kumarayush.tech/", repo: "https://github.com/ayushkumar2601/oryo" },
    { team: "AloneX", project: "MistakeMate", track: "Education", score: 78, url: "https://mistakemate.streamlit.app/", repo: "https://github.com/arijit20077/mistakemate" },
    { team: "Nobody", project: "Smriti", track: "Education", score: 78, url: "https://smriti.smrititutor.workers.dev/", repo: "https://github.com/darkyyy-xd/smriti" },
    { team: "AI avengers", project: "Krishakbandhu AI", track: "Agriculture", score: 77, url: "https://krishakbandhu-ai.vercel.app/", repo: "https://github.com/anucodes-19/krishakbandhu-ai" },
    { team: "Apu's inventory", project: "Dawa diary", track: "Healthcare", score: 76, url: "https://buildathon-promlem-set-1.onrender.com/", repo: "https://github.com/aparajita3107/buildathon-promlem-set-1" },
    { team: "Nexa", project: "Food Bridge", track: "Open innovation", score: 75, url: "https://buildathon-2026-ashy.vercel.app/", repo: "https://github.com/abirmitra1304/buildathon-2026" },
    { team: "Outcasts", project: "MEMcode", track: "Dev tools", score: 75, url: "https://memcode-omega.vercel.app", repo: "https://github.com/subhomoy-byte/memcode" },
    { team: "Fantastic 2", project: "LabTrace", track: "Open innovation", score: 71, url: "https://labtrace-eight.vercel.app", repo: "https://github.com/24f2006234/labtrace" },
    { team: "JUJUTSU", project: "ParaKhata", track: "Retail", score: 70, url: "https://parakhata.netlify.app/", repo: "https://github.com/anikm1107-ai/parakhata" },
    { team: "PARALLAX", project: "LockIN", track: "Education", score: 70, url: "https://www.thelockin.in/", repo: "https://github.com/nahanikita6-prog/lockin", hostCollege: true },
    { team: "Pramanick", project: "Swasthya Setu", track: "Healthcare", score: 69, hostCollege: true },
  ],
};
