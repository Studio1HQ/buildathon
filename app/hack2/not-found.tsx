import Link from "next/link";
import { inter, mono } from "../newyearhack/fonts";
import { Year } from "./Year";
import "../newyearhack/nyh.css";
import "./hack2.css";

/** The site's 404: the frame, the bar and the mountain of the first screen, and the two ways on. */
export default function NotFound() {
  return (
    <main className={`nyh h2 ${inter.variable} ${mono.variable}`}>
      <nav className="h2-bar" aria-label="New Year's Hack">
        <Link className="h2-name" href="/">new year’s<br />hack<Year /></Link>
        <a className="h2-studio" href="https://www.studio1hq.com" target="_blank" rel="noreferrer">by <i role="img" aria-label="Studio1" /></a>
      </nav>
      <section className="h2-lost">
        <div>
          <p className="h2-lost-tag">404</p>
          <h1>this page never shipped</h1>
          <p>The link is broken, or the page has moved. The hack is still on.</p>
          <div className="h2-ways"><Link className="h2-join" href="/">Back to the hack</Link><Link className="h2-join is-line" href="/2026">Buildathon 2026</Link></div>
        </div>
        <i className="ny-mountain" aria-hidden />
      </section>
    </main>
  );
}
