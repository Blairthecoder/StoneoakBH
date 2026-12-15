import Link from "next/link";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";

// Homepage hero. Above the ground line: the promise and the two actions.
// Below it: the four facts people check first, with roots that draw in once on load.
// The roots are the page's single motion moment (see .rt-roots in home.css).

const facts = [
  ["Secure video", "From anywhere in Texas"],
  ["No wait list", "Free consultation to start"],
  ["Aetna, Cigna, BCBS of Texas", "We verify your benefits"],
  ["Children, teens, and adults", "Parents stay involved"],
];

const roots = [
  "M200 0 C198 40 204 78 196 120 C190 152 198 190 192 236",
  "M200 6 C168 30 132 40 98 70 C72 92 56 120 30 140",
  "M201 8 C236 34 276 42 306 72 C330 96 352 112 384 126",
  "M198 40 C176 64 150 92 140 128 C132 156 118 180 96 206",
  "M202 46 C226 72 250 98 256 134 C262 162 280 186 300 214",
  "M112 62 C98 58 82 62 64 54",
  "M290 66 C306 60 322 66 342 58",
  "M146 120 C130 128 118 146 98 150",
  "M254 128 C270 134 284 150 306 152",
  "M196 150 C182 170 174 186 160 210",
];

export default function RootsHero() {
  return (
    <section className="rt-hero" aria-labelledby="home-title">
      <div className="shell rt-above">
        <p className="rt-kicker">{pages.home.eyebrow}</p>
        <h1 id="home-title">{pages.home.title}</h1>
        <div className="rt-above-row">
          <p className="rt-lede">{pages.home.intro}</p>
          <div className="rt-actions">
            <Link className="button" href="/telehealth#request">Ask about counseling</Link>
            <Link className="button button-outline" href="#care-path">Find your care path</Link>
            <p className="rt-call">Prefer to talk? <a href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a></p>
          </div>
          <svg className="rt-sprout" viewBox="0 0 120 140" aria-hidden="true" focusable="false">
            <path className="rt-stem" d="M60 140 C60 110 58 86 62 52" />
            <path className="rt-leaf rt-leaf-a" d="M61 80 C40 78 22 64 18 44 C40 44 56 58 61 80 Z" />
            <path className="rt-leaf rt-leaf-b" d="M62 64 C78 58 96 40 100 18 C78 22 64 40 62 64 Z" />
            <path className="rt-leaf rt-leaf-c" d="M62 52 C54 38 54 22 62 8 C70 22 70 38 62 52 Z" />
          </svg>
        </div>
      </div>
      <div className="rt-soil">
        <div className="shell rt-soil-inner">
          <dl className="rt-facts">
            {facts.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
          <svg className="rt-roots" viewBox="0 0 400 250" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">
            <ellipse className="rt-seed" cx="200" cy="4" rx="16" ry="11" />
            {roots.map((d, i) => <path key={d} d={d} pathLength="1" style={{ "--i": i }} />)}
          </svg>
        </div>
      </div>
    </section>
  );
}
