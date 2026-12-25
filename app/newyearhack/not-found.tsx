import { inter, mono } from "./fonts";
import "./nyh.css";

/* eslint-disable @next/next/no-img-element */
export default function NotFound() {
  return (
    <main className={`nyh ${inter.variable} ${mono.variable}`}>
      <section className="ny-sheet ny-lost">
        <img src="/newyearhack/art/404.webp" alt="404" width={1500} height={759} />
        <h1>this page quit early</h1>
        <p>The link is broken or the page has moved. <mark>The hack is still on.</mark></p>
        <a className="ny-go" href="/newyearhack">Back to the hack</a>
      </section>
    </main>
  );
}
