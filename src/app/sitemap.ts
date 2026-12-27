import { pages } from "@/content/navigation";
import { site } from "@/content/profile";

export default function sitemap() {
  return pages.map(({ path }) => ({ url: site + path }));
}
