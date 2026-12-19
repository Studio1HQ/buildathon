// Leaderboard: the top 25 teams of the online round, scored out of 100.
// Fill in each team below in rank order (1 = first). Leave score as null until it is final:
// the page then shows "TBA" in its place. Set published to true once the results are announced;
// that also lets search engines index /leaderboard. Update `updated` whenever you change the scores.

export type LeaderboardTeam = {
  team: string;
  members?: string; // e.g. "Asha & Rohan"
  project: string;
  track: string; // e.g. "Healthcare", "Developer tools"
  score: number | null; // out of 100
  url?: string; // the project's live site or demo, shown as "Visit website"
};

export const leaderboard: { published: boolean; announced: string; updated: string; teams: LeaderboardTeam[] } = {
  published: false,
  announced: "23 December",
  updated: "16 Dec 2026, 6:00 PM IST", // when the scores below were last changed
  teams: [
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
    { team: "Team name", project: "Project name", track: "Track", score: null },
  ],
};
