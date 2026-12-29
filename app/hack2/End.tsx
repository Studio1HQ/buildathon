import type { ReactNode } from "react";
import { Blur } from "./Last";

/** The way in, last on the main page and on the track pages. Sign-ups are kept by Luma, so there are only buttons here and no form of its own. */
export const End = ({ children }: { children: ReactNode }) => (
  <section className="h2-end" id="register">
    <i className="h2-view" aria-hidden />
    <h2><Blur>rsvp now</Blur></h2>
    <p>Join solo or as a team, and choose Busbar, CybeDefend or both. <br />Build from 16 to 31 January 2027. RSVP on Luma for updates.</p>
    <div>{children}</div>
  </section>
);
