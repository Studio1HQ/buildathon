import type { ReactNode } from "react";
import { Blur } from "./Last";

/** The way in, last on the main page and on the test pages. Sign-ups are kept by Luma, so there are only buttons here and no form of its own. */
export const End = ({ children }: { children: ReactNode }) => (
  <section className="h2-end" id="register">
    <i className="h2-view" aria-hidden />
    <h2><Blur>rsvp now</Blur></h2>
    <p>For the project you keep putting off. Free, solo or in a team of up to four.</p>
    <div>{children}</div>
  </section>
);
