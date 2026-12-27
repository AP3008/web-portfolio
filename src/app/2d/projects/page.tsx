import { TwoDLayout } from "@/components/2d/TwoDLayout";
import { ProjectsSection } from "@/components/2d/ProjectsSection";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/profile";
import { projects } from "@/content/projects";

export default function ProjectsPage() {
  return (
    <TwoDLayout backHref="/2d">
      <JsonLd data={{
        "@type": "ItemList",
        itemListElement: projects.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: p.title,
            description: [p.quote, p.description].filter(Boolean).join(" "),
            author: { "@id": site + "/#person" },
            codeRepository: `https://github.com/${p.repoOwner}/${p.repoName}`,
            url: p.devpostUrl,
            award: p.award,
            keywords: p.techStack,
          },
        })),
      }} />
      <ProjectsSection />
    </TwoDLayout>
  );
}
