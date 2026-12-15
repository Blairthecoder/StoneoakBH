import { pages } from "@/lib/pages";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqSearch from "@/components/FaqSearch";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import FaqList from "@/components/FaqList";
import { faqs, myths } from "@/lib/site";

export const metadata = { title: "Online Counseling FAQs: Insurance & Cost", description: "Answers about StoneOak online counseling: insurance, cost, free consultation, no wait list, who we serve, faith, privacy, and Medicaid community services.", alternates: { canonical: "/faq" } };

export default function FAQPage() {
  return <>
    <Breadcrumbs items={[["FAQs", "/faq"]]} />
    <PageHero eyebrow={pages.faq.eyebrow} title={pages.faq.title} intro={pages.faq.intro}  actions={[["Ask about counseling", "/telehealth#request"], ["Verify my insurance", "/insurance#verify"]]} phone />
    <section className="section"><div className="shell narrow"><FaqSearch items={faqs} /></div></section>
    <section className="section soft-section" id="myths"><div className="shell faq-grid"><div><p className="eyebrow">Myths vs. Facts</p><h2>Common Myths About Counseling</h2></div><FaqList items={myths.map(([m, f]) => [m, f])} /></div></section>
    <CTA />
    <JsonLd data={faqSchema(faqs)} />
  </>;
}
