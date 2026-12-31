import type { ReactNode } from "react";
import { Blur } from "./Last";

/** The way in, last on the main page and on the track pages. The registration form is on One Forms, so there are only buttons here. */
export const End = ({ children }: { children: ReactNode }) => (
  <section className="h2-end" id="register">
    <i className="h2-view" aria-hidden />
    <h2><Blur>register now</Blur></h2>
    <p>Join solo and pick the track that fits you. <br />Build from 16 to 31 January 2027. Registering takes about two minutes.</p>
    <div>{children}</div>
  </section>
);
