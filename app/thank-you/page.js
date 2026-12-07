import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = { title: "Thank You", robots: { index: false, follow: false } };
export default function ThankYouPage() { return <><PageHero eyebrow="Message received" title="Thank you for reaching out." intro="A member of our team will review your general inquiry and follow up during business hours." /><section className="section"><div className="shell narrow centered"><Link className="button" href="/">Return home</Link></div></section></>; }
