import { therapyApproaches } from "@/lib/approaches";
import Image from "next/image";
import Link from "next/link";
import "./home.css";
import CTA from "@/components/CTA";
import OwnerProfiles from "@/components/OwnerProfiles";
import CarePath from "@/components/CarePath";
import ProofStrip from "@/components/ProofStrip";
import FaqList from "@/components/FaqList";
import RootsHero from "@/components/RootsHero";
import { faqs, faithStatement, insurances, myths, photos, programs, services, site } from "@/lib/site";
import { posts } from "@/lib/blog";

export const metadata = { alternates: { canonical: "/" } };

const counseling = services.filter((s) => s.program === "counseling");
const community = services.filter((s) => s.program === "community");
const counselingPlans = insurances.filter((i) => i.scope === "counseling");

const benefits = [
  ["No commute or waiting room", "Join from home, so there is no traffic, parking, or time lost getting to an office."],
  ["Scheduling that fits", "Easier to fit sessions around school, work, and caregiving without taking a full day off."],
  ["Comfort and privacy", "Meet from a familiar, private space where children and adults often feel more at ease."],
  ["Parents stay involved", "Parents and caregivers can join check-ins from home, or from different locations, so everyone stays informed."],
  ["No wait list", "We currently have no wait list. Ask about a free consultation to get started."],
  ["Statewide access", "Houston-based team offering online counseling to clients located anywhere in Texas."],
];

const steps = [
  ["Reach out", "Ask about counseling online or call our team. Ask about a free consultation."],
  ["Insurance check", "We verify your benefits for Aetna, Cigna, or BCBS of Texas, or discuss other payment options."],
  ["Clinician match", "You are matched with a clinician based on needs, availability, and expertise."],
  ["Start online", "Meet by secure video from home and set goals together."],
];

export default function Home() {
  return (
    <div className="rt-home">
      <RootsHero />

      <section className="rt-carepath" id="care-path">
        <div className="shell"><CarePath /></div>
      </section>

      <section className="rt-statement" aria-labelledby="first-step">
        <div className="shell rt-statement-grid">
          <h2 id="first-step">Making the first step easier</h2>
          <div>
            <p className="rt-statement-lead">StoneOak Behavioral Health is a Houston-based practice offering online counseling for children, teens, and adults located anywhere in Texas. Our care is evidence-based, trauma-informed, person-centered, and holistic, and every client is matched with a clinician based on needs, availability, and expertise.</p>
            <ul className="rt-ticks">
              <li>Support for anxiety, stress, life changes, and relationships</li>
              <li>Counseling for children and teens with parents involved</li>
              <li>Clear communication about who will follow up and what happens next</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="rt-services" aria-labelledby="counseling-title">
        <div className="shell">
          <header className="rt-head">
            <h2 id="counseling-title">Counseling by secure video, anywhere in Texas</h2>
            <p>{programs.counseling.delivery}. Accepting {programs.counseling.coverage}.</p>
          </header>
          <div className="rt-tiles">
            {counseling.map((service) => (
              <article className="rt-tile" key={service.slug}>
                <div className="rt-tile-photo"><Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
                <div className="rt-tile-copy">
                  <p className="rt-small">{service.eyebrow}</p>
                  <h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3>
                  <p>{service.short}</p>
                  <Link className="text-link" href={`/services/${service.slug}`}>Explore {service.title}</Link>
                </div>
              </article>
            ))}
          </div>

          <div className="rt-community">
            <header>
              <h2>Medicaid community services in Greater Houston</h2>
              <p>{programs.community.delivery}, for eligible individuals. Community services have a separate eligibility process. Ask about eligibility and availability.</p>
              <Link className="button button-outline" href="/community-services">Explore community services</Link>
            </header>
            <ul className="rt-index">
              {community.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>
                    <h3>{service.title}</h3>
                    <p>{service.short}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProofStrip />

      <section className="rt-why" aria-labelledby="why-title">
        <div className="shell rt-why-grid">
          <div className="rt-why-head">
            <h2 id="why-title">Care that comes to you</h2>
            <p>StoneOak counseling happens by secure video, so getting support fits into real life.</p>
            <Link className="button" href="/telehealth">How online counseling works</Link>
          </div>
          <dl className="rt-why-list">
            {benefits.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="rt-approaches" aria-labelledby="approaches-title">
        <div className="shell">
          <header className="rt-head">
            <h2 id="approaches-title">Methods matched to your goals</h2>
            <p>Our clinicians use established, research-supported approaches. Counseling is available in English and Spanish.</p>
          </header>
          <div className="rt-glossary">
            <dl>
              {therapyApproaches.map((a) => <div key={a.slug}><dt>{a.short}</dt><dd>{a.summary}</dd></div>)}
            </dl>
            <Link className="button button-outline" href="/therapy-approaches">Explore therapy approaches</Link>
          </div>
        </div>
      </section>

      <section className="rt-values" aria-labelledby="values-title">
        <div className="shell rt-values-grid">
          <figure className="rt-ring-photo">
            <Image src={photos.homeStory.image} alt={photos.homeStory.alt} fill sizes="(max-width: 760px) 80vw, 40vw" />
          </figure>
          <div>
            <h2 id="values-title">Care rooted in values</h2>
            <p className="rt-statement-lead">Like an oak, lasting growth starts with strong roots: trusted relationships, practical skills, and consistent support. {faithStatement}</p>
            <dl className="rt-values-list">
              <div><dt>Evidence-based and trauma-informed</dt><dd>Person-centered, holistic care, with clients matched to a clinician based on needs, availability, and expertise.</dd></div>
              <div><dt>Privacy and professional standards</dt><dd>We follow HIPAA-compliant practices to protect the privacy and security of client information.</dd></div>
              <div><dt>Connected to real life</dt><dd>Online sessions from home keep counseling practical and connected to the routines where challenges and progress happen.</dd></div>
            </dl>
            <Link className="button button-outline" href="/about">Our story</Link>
          </div>
        </div>
      </section>

      <section className="rt-myths" aria-labelledby="myths-title">
        <div className="shell">
          <header className="rt-head">
            <h2 id="myths-title">Common myths about counseling</h2>
            <p>Tap a myth to see the fact.</p>
          </header>
          <div className="rt-myth-list">
            {myths.map(([m, f]) => (
              <details key={m}>
                <summary><h3>{m.replace(/^Myth:\s*/, "")}</h3></summary>
                <p><strong>Fact:</strong> {f}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <OwnerProfiles compact />

      <section className="rt-start" aria-labelledby="start-title">
        <div className="shell rt-start-grid">
          <div>
            <h2 id="start-title">Simple steps to get started</h2>
            <ol className="rt-steps">
              {steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
            </ol>
          </div>
          <aside className="rt-plans" aria-labelledby="plans-title">
            <h2 id="plans-title">Insurance for online counseling</h2>
            <p>Counseling accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Ask about additional payment options. Medicaid applies to community services through a separate eligibility process.</p>
            <ul>
              {counselingPlans.map((insurance) => (
                <li key={insurance.slug}>
                  <Link href={`/start/insurance/${insurance.slug}`}>
                    {insurance.logo ? <img src={insurance.logo} alt={insurance.name} /> : <strong>{insurance.name}</strong>}
                    <span>Start with this plan</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="button" href="/insurance#verify">Verify my insurance</Link>
          </aside>
        </div>
      </section>

      <section className="rt-area" aria-labelledby="area-title">
        <div className="shell rt-area-grid">
          <h2 id="area-title">Rooted in Houston, counseling across Texas</h2>
          <div>
            <p>StoneOak is based in Houston and serves Greater Houston, including Humble, Spring, Katy, and surrounding areas. Online counseling is available to clients located anywhere in Texas.</p>
            <Link className="text-link" href="/service-area">See our service area</Link>
          </div>
        </div>
      </section>

      <section className="rt-faq" aria-labelledby="faq-title">
        <div className="shell rt-faq-grid">
          <div>
            <h2 id="faq-title">Clarity before care begins</h2>
            <p>Starting counseling can bring questions. These answers cover the most common first steps.</p>
            <Link className="text-link" href="/faq">Read all FAQs</Link>
          </div>
          <FaqList items={faqs.slice(0, 5)} />
        </div>
      </section>

      <section className="rt-reads" aria-labelledby="reads-title">
        <div className="shell">
          <header className="rt-head rt-head-row">
            <h2 id="reads-title">Guidance for the next step</h2>
            <Link className="text-link" href="/blog">View all resources</Link>
          </header>
          <ul className="rt-read-list">
            {["does-online-therapy-work", "how-much-does-therapy-cost", "how-to-find-the-right-therapist"].map((slug) => posts.find((p) => p.slug === slug)).filter(Boolean).map((post) => (
              <li key={post.slug}>
                <p className="rt-small">{post.category}</p>
                <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                <p>{post.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTA />
    </div>
  );
}
