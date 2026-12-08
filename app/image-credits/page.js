import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Image Credits",
  description: "Photography credits for images used on the Stone Oak Behavioral Health website.",
  alternates: { canonical: "/image-credits" },
  robots: { index: false, follow: true },
};

const credits = [
  {
    title: "Counseling Conversation",
    photographer: "Alex Green",
    href: "https://www.pexels.com/photo/black-psychologist-with-african-american-client-5699424/",
  },
  {
    title: "Behavioral Health Assessment",
    photographer: "Antoni Shkraba",
    href: "https://www.pexels.com/photo/a-psychologist-giving-psychotherapy-session-7579187/",
  },
  {
    title: "Individual Counseling Session",
    photographer: "Polina Tankilevitch",
    href: "https://www.pexels.com/photo/a-patient-talking-to-a-psychologist-5234624/",
  },
  {
    title: "Care Coordination Conversation",
    photographer: "Alex Green",
    href: "https://www.pexels.com/photo/black-man-visiting-female-psychologist-in-modern-office-5699464/",
  },
];

export default function ImageCreditsPage() {
  return (
    <>
      <PageHero eyebrow="Website Photography" title="Image Credits" intro="We gratefully acknowledge the photographers whose work helps illustrate compassionate, culturally responsive behavioral health care." />
      <section className="section">
        <div className="shell narrow legal-copy">
          <h2>Photography From Pexels</h2>
          <p>The photographs shown on this website are licensed through Pexels. The people pictured are models and are not Stone Oak clients, clinicians, or staff.</p>
          <ul>
            {credits.map((credit) => (
              <li key={credit.href}>
                <a href={credit.href} target="_blank" rel="noreferrer">{credit.title}</a> | Photo by {credit.photographer} on Pexels
              </li>
            ))}
          </ul>
          <p><a href="https://www.pexels.com/license/" target="_blank" rel="noreferrer">View the Pexels license</a></p>
        </div>
      </section>
    </>
  );
}
