import Script from "next/script";

const FORM = "FqFENfNW1Og";

/** The way in for sponsors: One Forms' script opens the form over the page and stores the answers there. Without scripts the link opens the form's own page. */
export const Sponsor = () => (
  <>
    <a className="h2-pill" href={`https://forms.studio1hq.com/f/${FORM}`} target="_blank" rel="noreferrer" data-one-form={FORM} aria-haspopup="dialog">Apply to sponsor</a>
    <Script src="https://forms.studio1hq.com/embed.js" />
  </>
);
