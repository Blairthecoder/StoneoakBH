import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = { title: "Privacy & Cookies Policy", description: "How Stone Oak Behavioral Health collects, uses, and protects information submitted through this website, including cookies.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return <>
    <PageHero eyebrow="Privacy" title="Privacy & Cookies Policy" intro="Stone Oak Behavioral Health is committed to protecting your privacy. This policy explains how information submitted through this website is collected, used, and protected." />
    <section className="section legal-copy"><div className="shell narrow">
      <h2>Information We Collect</h2>
      <p>The website’s contact, insurance verification, and referral forms collect contact details only, such as name, phone, email, and the plan or service you are asking about. Please do not send diagnoses, medications, dates of birth, member IDs, or other protected health information through these forms or regular email.</p>
      <p>When you choose secure intake, you leave this website and use a third-party secure form service. Intake may collect parent or guardian details, client information, insurance or Medicaid information, referring physician details, and the reason for seeking services. Review the notices presented with that form before submitting.</p>
      <p>We may also collect non-personal information, such as browser type, device information, and website usage data, to operate and improve the site.</p>
      <h2>How We Use Information</h2>
      <ul><li>Respond to inquiries and verification requests</li><li>Process intake and onboarding requests</li><li>Communicate about appointments or services</li><li>Coordinate care with providers when appropriate and authorized</li><li>Improve our website and user experience</li><li>Maintain compliance with applicable healthcare regulations</li></ul>
      <h2>HIPAA</h2>
      <p>As a behavioral health provider, Stone Oak protects health information in accordance with the Health Insurance Portability and Accountability Act (HIPAA). This website notice does not replace the Notice of Privacy Practices provided to clients.</p>
      <h2>Sharing of Information</h2>
      <p>We do not sell or rent personal information. We share information only when necessary: with healthcare providers involved in care, when required by law, or to protect the safety of clients and the community.</p>
      <h2 id="cookies">Cookies and Website Data</h2>
      <p>This website may use essential cookies for core functions such as page navigation and secure form submissions, and performance cookies that collect anonymous usage data. We do not use cookies to collect sensitive personal health information. You can view, block, or delete cookies in your browser settings; disabling cookies may affect some site functions.</p>
      <h2>Your Rights</h2>
      <p>You may request access to your personal information, request corrections, or request limits on how it is used by contacting us.</p>
      <h2>Updates</h2>
      <p>We may update this policy from time to time. Updates will be posted on this page.</p>
      <h2>Contact Us</h2>
      <p>{site.name} · Houston, Texas · <a href={site.phoneHref}>{site.phone}</a> · <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </div></section>
  </>;
}
