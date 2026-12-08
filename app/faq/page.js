import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSearch from "@/components/FaqSearch";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { faqs } from "@/lib/site";

export const metadata = { title: "Telehealth Behavioral Health FAQs: Medicaid & Ages", description: "Answers about Stone Oak services, ages served (4–74), Medicaid and insurance, assessments, telehealth benefits, and how to start care.", alternates: { canonical: "/faq" } };

export default function FAQPage() {
  return <>
    <Breadcrumbs items={[["FAQs", "/faq"]]} />
    <PageHero eyebrow="Frequently Asked Questions" title="Answers to Help Families Understand Our Services" intro="Starting behavioral health services can bring questions. These answers help you feel informed and confident about connecting with our team." />
    <section className="section"><div className="shell narrow"><FaqSearch items={faqs} /></div></section>
    <CTA />
    <JsonLd data={faqSchema(faqs)} />
  </>;
}
