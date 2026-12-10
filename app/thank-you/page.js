import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = { title: "Thank You", robots: { index: false, follow: false } };
export default function ThankYouPage() {
  return <>
    <PageHero eyebrow="Submission Received" title="Thank You" intro="Your information has been submitted. A member of our team will contact you during business hours to discuss next steps." />
    <section className="section"><div className="shell narrow centered">
      <p>Need to talk sooner? Call <a className="text-link" href={site.phoneHref}>{site.phone}</a>.</p>
      <div className="button-row centered-row"><Link className="button" href="/blog">Browse Resources</Link><Link className="button button-outline" href="/">Return Home</Link></div>
      <p className="note">{site.crisis} You can also call or text 988.</p>
    </div></section>
  </>;
}
