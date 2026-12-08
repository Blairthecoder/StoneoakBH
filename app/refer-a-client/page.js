import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = { title: "Refer a Client", description: "Referral information for schools, pediatricians, case managers, and other partners connecting Texas clients with telehealth behavioral health services.", alternates: { canonical: "/refer-a-client" } };

export default function ReferClientPage() {
  return <>
    <PageHero eyebrow="For Community Partners" title="Connect a Person or Family With Stone Oak" intro="We welcome inquiries from healthcare providers, schools, case managers, community organizations, and family advocates." />
    <section className="section"><div className="shell referral-grid">
      <div>
        <p className="eyebrow">Before Referring</p><h2>Help Us Make the Handoff Clear</h2>
        <p>Confirm that the individual or legal guardian is aware of the referral and agrees to be contacted. Our team will review telehealth fit, the client’s Texas location, insurance, authorization, and next steps.</p>
        <ol className="steps-list">
          <li><span>1</span><div><h3>Share the Secure Intake</h3><p>The individual or guardian can complete the secure intake form directly.</p></div></li>
          <li><span>2</span><div><h3>Call With General Questions</h3><p>Partners may call {site.phone} to discuss service categories and referral workflow without sharing protected health information.</p></div></li>
          <li><span>3</span><div><h3>Coordinate the Next Step</h3><p>Once appropriate consent is in place, our team can explain the documentation and coordination process.</p></div></li>
        </ol>
      </div>
      <aside className="info-card"><h2>Start a Secure Intake</h2><p>Use the secure form for information that may include personal or health details. Do not send protected health information through ordinary email or the general contact form.</p><Link className="button" href="/start">Choose an Intake Path</Link><a className="text-link" href={site.phoneHref}>Call {site.phone} →</a></aside>
    </div></section>
    <CTA />
  </>;
}
