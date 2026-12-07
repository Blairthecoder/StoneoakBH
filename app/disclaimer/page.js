import PageHero from "@/components/PageHero";

export const metadata = { title: "Website Disclaimer", description: "Website disclaimer for Stone Oak Behavioral Health. Information on this site is general and is not medical advice.", alternates: { canonical: "/disclaimer" } };

export default function DisclaimerPage() {
  return <>
    <PageHero eyebrow="Legal" title="Website Disclaimer" />
    <section className="section legal-copy"><div className="shell narrow">
      <p>The information on the Stone Oak Behavioral Health website is intended for general informational purposes only. While we strive to keep content accurate and up to date, we make no guarantees about the completeness, reliability, or accuracy of the information presented.</p>
      <p>This website does not provide medical or clinical advice, diagnosis, or treatment. Viewing this site or submitting information through forms does not establish a provider-patient relationship. Anyone seeking behavioral health support should contact a qualified professional for evaluation and care.</p>
      <p>Interactive tools on this site, including the “Find the Right Support” guide, offer general guidance only and are not a diagnosis or assessment.</p>
      <p>Any reliance you place on the information provided is at your own discretion. This website may link to third-party websites; we do not control or endorse their content, policies, or practices.</p>
      <p><strong>In an emergency, call 911. For a mental health crisis, call or text 988.</strong></p>
    </div></section>
  </>;
}
