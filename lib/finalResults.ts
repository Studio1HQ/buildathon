import { leaderboard } from "./leaderboard";

// Final results of the Grand Finale, shown on /leaderboard.
// Write each winner's team name exactly as in lib/leaderboard.ts: the project and links are filled in from there.
// Photos: put them in public/winners/ and list one per member in `people`. Duos show side by side (each photo portrait, 2:3), solos fill the box (4:3).
// An empty team shows "To be announced"; no people shows a placeholder.
// Once all three prizes have a team, the home page button and the top bar switch to "Final results" by themselves.

export type Person = { name: string; photo: string };
export type Winner = { team: string; project?: string; url?: string; people?: Person[] };

const p = (name: string, file: string): Person => ({ name, photo: `/winners/${file}.webp` });

export const finalResults: { prizes: [Winner, Winner, Winner]; tracks: (Winner & { track: string })[]; feedback: { name: string; photo?: string } } = {
  prizes: [
    { team: "Hell Code", people: [p("Ayush Kumar", "ayush-kumar"), p("Subhasree Paul", "subhasree-paul")] }, // 1st prize
    { team: "Virtual Valley", people: [p("Raunak Saha", "raunak-saha-duo-2"), p("Abhirup Sarkar", "abhirup-sarkar")] }, // 2nd prize
    { team: "Team RavenX", people: [p("Snigdha Sarkar", "snigdha-sarkar-2"), p("Khurram Mahmood", "khurram-mahmood")] }, // 3rd prize
  ],
  tracks: [
    { track: "Innovation", team: "Outcasts", people: [p("Subhomoy Mukhopadhyay", "subhomoy-mukhopadhyay"), p("Arpan Roy", "arpan-roy")] },
    { track: "Impact", team: "Dr. Doom", people: [p("Aniruddha Paul", "aniruddha-paul")] },
    { track: "Execution", team: "Demolition Boyz", project: "CareBridge", url: "https://carevault-patient.vercel.app/", people: [p("Demolition Boyz", "demolition-boyz")] },
    { track: "AI tutor", team: "PARALLAX", people: [p("Niladri Seal", "niladri-seal-2"), p("Nikita Naha", "nikita-naha")] },
  ],
  feedback: { name: "Raunak Saha", photo: "/winners/raunak-saha.webp" },
};

export const finalsOut = finalResults.prizes.every((p) => p.team);

/** The winner's entry in the online round: project, links and track. */
export const teamEntry = (name: string) => leaderboard.teams.find((t) => name && t.team.toLowerCase() === name.toLowerCase());
