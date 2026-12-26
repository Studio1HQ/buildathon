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
    { team: "Hell Code", people: [p("Ayush Kumar", "ayush-kumar-solo-3")] }, // 1st prize
    { team: "Virtual Valley", people: [p("Raunak Saha", "raunak-saha-duo-v3"), p("Abhirup Sarkar", "abhirup-sarkar-v3")] }, // 2nd prize
    { team: "Team RavenX", people: [p("Snigdha Sarkar", "snigdha-sarkar-v3"), p("Khurram Mahmood", "khurram-mahmood-v3")] }, // 3rd prize
  ],
  tracks: [
    { track: "Innovation", team: "Outcasts", people: [p("Subhomoy Mukhopadhyay", "subhomoy-mukhopadhyay-v3"), p("Arpan Roy", "arpan-roy-v3")] },
    { track: "Impact", team: "Dr. Doom", people: [p("Aniruddha Paul", "aniruddha-paul-v4")] },
    { track: "Execution", team: "Demolition Boyz", project: "CareBridge", url: "https://carevault-patient.vercel.app/", people: [p("Soyuz Paul", "soyuz-paul-solo-2")] },
    { track: "AI tutor", team: "PARALLAX", people: [p("Niladri Seal", "niladri-seal-v3"), p("Nikita Naha", "nikita-naha-2")] },
  ],
  feedback: { name: "Raunak Saha", photo: "/winners/raunak-saha-v3.webp" },
};

export const finalsOut = finalResults.prizes.every((p) => p.team);

/** The winner's entry in the online round: project, links and track. */
export const teamEntry = (name: string) => leaderboard.teams.find((t) => name && t.team.toLowerCase() === name.toLowerCase());

/** Every winner with the text of its shared post. The images are public/winners/share/<slug>.png (1200 x 630). */
export const awards = [
  ...finalResults.prizes.map((w, i) => ({ w, slug: ["1st-prize", "2nd-prize", "3rd-prize"][i], place: ["1st prize", "2nd prize", "3rd prize"][i], won: `won ${["1st", "2nd", "3rd"][i]} prize` })),
  ...finalResults.tracks.map((w) => ({ w, slug: w.track.toLowerCase().replace(/ /g, "-"), place: `Best ${w.track}`, won: `won the ${w.track} prize` })),
].map(({ w, slug, place, won }) => {
  const project = w.project ?? teamEntry(w.team)?.project;
  return { slug, place, who: w.team, text: `${w.team} ${won} at Buildathon 2026 by Studio1${project ? ` with ${project}` : ""}!` };
}).concat({ slug: "best-feedback", place: "Best feedback", who: finalResults.feedback.name, text: `${finalResults.feedback.name} gave the best feedback on Geniffy at Buildathon 2026 by Studio1!` });
