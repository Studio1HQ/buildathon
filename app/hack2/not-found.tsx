import Link from "next/link";
import { inter, mono } from "../newyearhack/fonts";
import { Bar } from "./Bar";
import { Foot } from "./Foot";
import "../newyearhack/nyh.css";
import "./hack2.css";

/** The site's 404: the main page's first screen, with the two ways on. */
export default function NotFound() {
  return (
    <main className={`nyh h2 ${inter.variable} ${mono.variable}`}>
      <Bar />
      <section className="h2-hero h2-lost">
        <i className="h2-view" aria-hidden />
        <header>
          <b>404</b>
          <h1>this page never shipped</h1>
          <p>The link is broken, or the page has moved. The hack is still on.</p>
          <div><Link className="h2-join" href="/">Back to the hack</Link><a className="h2-join h2-tell" href="/buildathon-2026">Buildathon 2026</a></div>
        </header>
      </section>
      <Foot />
    </main>
  );
}
