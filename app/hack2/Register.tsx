import type { ReactNode } from "react";
import { REGISTER_URL } from "./links";

/** The way to sign up: on the bar, the main page's first screen, its first prize, the footer and in the "register now" panel of every page.
 *  There is no "noreferrer", so the form's Insights page shows how many people came from this site. */
export const Register = ({ className = "nyh-btn nyh-register", onClick, children }: { className?: string; onClick?: () => void; children?: ReactNode }) => (
  <a className={className} href={REGISTER_URL} target="_blank" rel="noopener" onClick={onClick}>Register now{children}</a>
);
