import { NEWS } from "./facts";
import { Form } from "./Form";

/* eslint-disable @next/next/no-img-element */
/** The place for updates: a slim strip above the bar, on every page of the hack, plain white with contour lines at both ends, and in the middle a silver gavel, the words in the letters of the bar and its black button. All of it is one link, which opens the form on the same page. */
export const News = () => (
  <aside className="h2-news" aria-label="Update">
    <Form id={NEWS.form} name={NEWS.title} early className="h2-update">
      <img src="/hack2/news-gavel.webp" alt="" width={102} height={150} /><b>{NEWS.title}</b>
      <strong className="h2-do">{NEWS.go}<svg viewBox="0 0 16 16" aria-hidden><path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></strong>
    </Form>
  </aside>
);
