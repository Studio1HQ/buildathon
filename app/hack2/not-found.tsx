import Link from "next/link";
import { inter, mono } from "../newyearhack/fonts";
import { Year } from "./Year";
import "../newyearhack/nyh.css";
import "./hack2.css";

/** The hack's own 404: the frame, the bar and the mountain of the first screen. */
export default function NotFound() {
  return (
    <main className={`nyh h2 ${inter.variable} ${mono.variable}`}>
      <nav className="h2-bar" aria-label="New Year's Hack">
        <Link className="h2-name" href="/hack2">new year’s<br />hack<Year /></Link>
        <a className="h2-studio" href="https://www.studio1hq.com" target="_blank" rel="noreferrer">by <i role="img" aria-label="Studio1" /></a>
      </nav>
      <section className="h2-lost">
        <div>
          <p className="h2-lost-tag">404</p>
          <h1>this page never shipped</h1>
          <p>The link is broken, or the page has moved. The hack is still on.</p>
          <Link className="h2-join" href="/hack2">Back to the hack</Link>
        </div>
        <i className="ny-mountain" aria-hidden />
      </section>
    </main>
  );
}
