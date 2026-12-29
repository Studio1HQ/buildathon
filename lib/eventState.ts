import { site } from "./content";

/** Adds a class to <html> at a given moment, or at once when it has passed. */
const mark = (name: string, at: string) => `(function(){var d=Date.parse(${JSON.stringify(at)})-Date.now();function s(){document.documentElement.classList.add("${name}")}if(d<=0)s();else if(d<864e5)setTimeout(s,d)})();`;

/** What the Buildathon 2026 shows: registration closed, results out, finale open. The buttons and the top bar follow these classes.
 *  It runs in app/layout.tsx before the page paints, and again in the Buildathon's 404: Next.js draws a 404 in the browser, where scripts in the markup do not run. */
export const eventState = mark("reg-closed", site.closesAt) + mark("results-live", site.resultsAt) + mark("finale-live", site.finaleSubmitAt);
