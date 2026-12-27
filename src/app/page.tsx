import { Gatekeeper } from "@/components/gate/Gatekeeper";
import { JsonLd } from "@/components/JsonLd";
import { name, role, site, summary } from "@/content/profile";
import { socialLinks } from "@/content/socials";

export default function HomePage() {
  return (
    <>
      <JsonLd data={{
        "@type": "Person",
        "@id": site + "/#person",
        name,
        url: site,
        jobTitle: role,
        description: summary,
        sameAs: socialLinks.map((link) => link.url),
      }} />
      <Gatekeeper />
    </>
  );
}
