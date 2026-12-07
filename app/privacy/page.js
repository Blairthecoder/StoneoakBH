import PageHero from "@/components/PageHero";

export const metadata = { title: "Privacy Notice", description: "Website privacy information for Stone Oak Behavioral Health.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return <>
    <PageHero eyebrow="Privacy" title="Website Privacy Notice" intro="This page explains the limited information collected through this public website." />
    <section className="section legal-copy"><div className="shell narrow">
      <h2>General Inquiries</h2><p>The public contact form is for general questions only. Do not use it to send diagnoses, medications, dates of birth, insurance identifiers, or other protected health information.</p>
      <h2>Secure Intake</h2><p>When you choose the secure intake link, you leave this website and use a third-party form service. Review the notices presented with that form before submitting information.</p>
      <h2>Analytics and Hosting</h2><p>The website host may process standard technical information such as IP address, browser type, requested pages, and security logs to operate and protect the site.</p>
      <h2>Questions</h2><p>For privacy questions, email info@stoneoakbh.com or call 281-896-3537.</p>
      <p className="note">This website notice is not a substitute for any Notice of Privacy Practices that may apply to clinical services.</p>
    </div></section>
  </>;
}
