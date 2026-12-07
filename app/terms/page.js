import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = { title: "Terms & Conditions", description: "Terms and conditions for using the Stone Oak Behavioral Health website.", alternates: { canonical: "/terms" } };

const sections = [
  ["Use of Website", "This website provides information about our behavioral health services and allows users to submit inquiries or intake forms. By using this site, you agree to use it only for lawful purposes and in a way that does not infringe on the rights of others. You agree not to misuse the website, attempt unauthorized access, or interfere with its functionality."],
  ["No Medical Advice", "The information on this website is for general informational purposes only and does not constitute medical or clinical advice. Use of this website does not establish a provider-patient relationship. For professional evaluation, diagnosis, or treatment, contact our team directly or seek appropriate medical care."],
  ["Intake and Service Requests", "Submitting an intake form or contacting us through the website does not guarantee acceptance into services. All service requests are subject to review, eligibility, and availability. We determine appropriate services based on clinical assessment and organizational guidelines."],
  ["Privacy and Confidentiality", "Information submitted through this website is handled in accordance with our Privacy Policy and applicable healthcare regulations. While we take reasonable measures to protect your data, submitting information online carries some level of risk."],
  ["HIPAA and Health Information", "Stone Oak follows applicable privacy standards related to protected health information. Communication through the website or email may not always be fully secure. For sensitive or urgent matters, please contact us by phone."],
  ["Intellectual Property", "All content on this website, including text, design, graphics, and branding, is the property of Stone Oak Behavioral Health unless otherwise stated. Unauthorized use, reproduction, or distribution is prohibited."],
  ["Third-Party Links", "This website may link to third-party websites. We are not responsible for the content, accuracy, or privacy practices of those sites."],
  ["Limitation of Liability", "Stone Oak Behavioral Health is not liable for any direct, indirect, or incidental damages resulting from the use of, or inability to use, this website. We do not guarantee that the website will always be available or error free."],
  ["Changes to Terms", "We may update these Terms and Conditions at any time. Updates will be posted on this page, and continued use of the website indicates acceptance of the revised terms."],
  ["Governing Law", "These Terms and Conditions are governed by the laws of the State of Texas."],
];

export default function TermsPage() {
  return <>
    <PageHero eyebrow="Legal" title="Terms & Conditions" intro="By accessing or using our website and services, you agree to the following terms." />
    <section className="section legal-copy"><div className="shell narrow">
      {sections.map(([h, p]) => <div key={h}><h2>{h}</h2><p>{p}</p></div>)}
      <h2>Contact Us</h2><p>{site.name} · Houston, Texas · <a href={site.phoneHref}>{site.phone}</a> · <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </div></section>
  </>;
}
