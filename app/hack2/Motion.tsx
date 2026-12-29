"use client";
import { useEffect } from "react";

/** The parts that arrive one after another: each section's sentence and button, then its cards. Titles have their own effect (Blur in Last.tsx); the last section, "rsvp now", stands still. */
const PARTS = [".ny-top p", ".ny-top > a", ".h2-sponsors > header > a", ".h2-sponsors > div", ".ny-cards > li", ".h2-prizes > li", ".h2-steps > li", ".h2-last ul > li", ".h2-last footer"].map((part) => `.h2 .ny-page ${part}`).join();
const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

/** What is still below the screen when the page opens rises into place once, when it is reached; a card's silver object settles a moment after it.
 *  Without scripts, with reduced motion and on paper everything is simply there. */
export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const parts = [...document.querySelectorAll<HTMLElement>(PARTS)].filter((part) => part.getBoundingClientRect().top > innerHeight);
    const eye = new IntersectionObserver((all) => {
      all.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        const delay = Math.min(i, 5) * 80;
        eye.unobserve(target);
        target.removeAttribute("data-wait");
        target.animate({ opacity: [0, 1], translate: ["0 24px", "0 0"] }, { duration: 800, delay, easing: EASE, fill: "backwards" });
        target.querySelector(".ny-art")?.animate({ scale: [0.88, 1] }, { duration: 1100, delay, easing: EASE, fill: "backwards" });
      });
    }, { rootMargin: "99999px 0px -8% 0px" }); // everything above the screen counts as reached, so a quick jump leaves nothing hidden behind
    parts.forEach((part) => { part.setAttribute("data-wait", ""); eye.observe(part); });
    return () => { eye.disconnect(); parts.forEach((part) => part.removeAttribute("data-wait")); };
  }, []);
  return null;
}
