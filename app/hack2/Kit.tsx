import { inter, mono } from "../newyearhack/fonts";
import { Bar } from "./Bar";
import { CopyGuide } from "./CopyGuide";
import { Cup } from "./Cup";
import { End } from "./End";
import { Foot } from "./Foot";
import { Blur } from "./Last";
import { Ld } from "./Ld";
import { LUMA_URL, REGISTER_URL } from "./links";
import { Motion } from "./Motion";
import { Studio } from "./partner/Studio";
import { Register } from "./Register";
import { facts } from "./TestPage";
import { site } from "@/lib/content";
import "../newyearhack/nyh.css";
import "./hack2.css";

/* eslint-disable @next/next/no-img-element */
/** The brand kit: what a community partner needs to tell people about the hack. Its files are in public/hack2/kit; each picture has a small .webp beside it for this page. */
export const KIT = {
  slug: "kit", title: "brand kit", page: "Brand kit | New Year's Hack 2027 by Studio1",
  about: "The brand kit of New Year's Hack 2027 for community partners: the logo as SVG and PNG, posters for WhatsApp, Instagram and LinkedIn, a poster with your own logo and its caption, and a message to copy.",
};
const LOGOS: [name: string, file: string, dark?: true][] = [
  ["New Year’s Hack, black", "new-years-hack-2027-black"], ["New Year’s Hack, white", "new-years-hack-2027-white", true],
  ["Studio1 on light", "studio1-for-light"], ["Studio1 on dark", "studio1-for-dark", true],
];
const POSTERS: [name: string, what: string, file: string][] = [
  ["Launch", "For a first post", "poster-launch"],
  ["WhatsApp", "For any group", "poster-whatsapp"],
  ["WhatsApp for colleges", "For student groups", "poster-whatsapp-colleges"],
  ["Community partner", "Add your own logo", "poster-community-partner"],
];
const MESSAGE = `New Year's Hack 2027 is a free two-week online hackathon by Studio1. Finish an old project or start a new one, on your own.

Registration is open now.
Build from 16 to 31 January 2027.
Open to all: students, professionals and builders. Solo only.

Register: ${REGISTER_URL}
Updates: ${LUMA_URL}`;

const Get = ({ file, type }: { file: string; type: "SVG" | "PNG" }) => <a className="h2-pill" href={`/hack2/kit/${file}.${type.toLowerCase()}`} download aria-label={`Download ${file} as ${type}`}>{type}<Down /></a>;
const Down = () => <svg viewBox="0 0 16 16" aria-hidden><path d="M8 2.5v7.6M4.8 7l3.2 3.2L11.2 7M3 13.2h10" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;

export const KitPage = () => (
  <main className={`nyh h2 ${inter.variable} ${mono.variable}`}>
    <Ld of={facts(KIT)} />
    <Bar />
    <section className="h2-hero h2-test">
      <i className="h2-view" aria-hidden />
      <header>
        <h1><Cup of="badge" />{KIT.title}</h1>
        <p>For community partners: the logo, the posters and the words to tell your people about New Year’s Hack.</p>
        <div><a className="h2-join" href="/hack2/kit/new-years-hack-2027-brand-kit.zip" download>Download everything<Down /></a></div>
      </header>
    </section>
    <section className="h2-part" id="logos">
      <header><h2><Blur>the logos</Blur></h2><p>Please keep them as they are: black on a light background, white on a dark one.</p></header>
      <ul className="h2-kit">{LOGOS.map(([name, file, dark]) => (
        <li key={file}><div className={dark ? "is-dark" : undefined}><img src={`/hack2/kit/${file}.svg`} alt={name} loading="lazy" /></div><footer><h3>{name}</h3><Get file={file} type="SVG" /><Get file={file} type="PNG" /></footer></li>
      ))}</ul>
    </section>
    <section className="h2-part" id="posters">
      <header><h2><Blur>the posters</Blur></h2><p>Ready to post. The code on each one opens the registration form.</p></header>
      <ul className="h2-kit is-posters">{POSTERS.map(([name, what, file]) => (
        <li key={file}><img src={`/hack2/kit/${file}.webp`} alt={`The ${name} poster of New Year’s Hack 2027`} width={720} height={900} loading="lazy" /><footer><div><h3>{name}</h3><p>{what}</p></div>{file.endsWith("partner") ? <a className="h2-pill" href="#partner">Make yours</a> : <Get file={file} type="PNG" />}</footer></li>
      ))}</ul>
    </section>
    <section className="h2-part" id="partner">
      <header><h2><Blur>your own poster</Blur></h2><p>Add your logo and your community’s name. We clear the background, centre the logo and write the caption.</p></header>
      <Studio />
    </section>
    <section className="h2-part" id="words">
      <header><h2><Blur>the words</Blur></h2><p>A short message for your group, page or newsletter.</p></header>
      <div className="h2-note"><p>{MESSAGE}</p><CopyGuide name="new-years-hack-2027" message>{MESSAGE}</CopyGuide></div>
      <p className="h2-hint">Need another size or format? <a href={`mailto:${site.contact}`}>Write to us</a></p>
    </section>
    <End><Register /></End>
    <Foot />
    <Motion />
  </main>
);
