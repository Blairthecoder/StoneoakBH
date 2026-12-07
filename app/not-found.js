import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return <><PageHero eyebrow="404" title="This Page Could Not Be Found" intro="The page may have moved, but support is still close by." /><section className="section"><div className="shell narrow centered"><Link className="button" href="/">Return Home</Link></div></section></>;
}
