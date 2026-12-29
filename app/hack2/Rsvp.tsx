import { LumaLabel } from "../newyearhack/Postcard";
import { LUMA_URL } from "./links";

/** The way to sign up, with Luma's own logo: on the main page's first screen and in the "rsvp now" panel of every page. */
export const Rsvp = () => (
  <a className="nyh-btn nyh-rsvp" href={LUMA_URL} target="_blank" rel="noopener noreferrer" aria-label="RSVP on Luma">
    <LumaLabel words="RSVP on" w={400} />
  </a>
);
