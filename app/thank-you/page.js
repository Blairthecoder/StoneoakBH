import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = { title: "Thank You", robots: { index: false, follow: false } };
export default function ThankYouPage() {
  return <>
    <PageHero eyebrow="Submission Received" title="Thank You" intro="Your information has been submitted. Our team will review it and connect with you during business hours to discuss next steps." />
    <section className="section"><div className="shell narrow centered">
      <p>Need to talk sooner? Call <a className="text-link" href={site.phoneHref}>{site.phone}</a>, {site.hours}.</p>
      <div className="button-row centered-row"><Link className="button" href="/start">Start Secure Intake</Link><Link className="button button-outline" href="/">Return Home</Link></div>
      <p className="note">If anyone is in immediate danger, call 911. For a mental health crisis, call or text 988.</p>
    </div></section>
  </>;
}
