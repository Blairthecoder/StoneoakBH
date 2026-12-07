import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata = { title: "Thank You", robots: { index: false, follow: false } };
export default function ThankYouPage() { return <><PageHero eyebrow="Message Received" title="Thank You for Reaching Out" intro="A member of our team will review your general inquiry and follow up during business hours." /><section className="section"><div className="shell narrow centered"><Link className="button" href="/">Return Home</Link></div></section></>; }
