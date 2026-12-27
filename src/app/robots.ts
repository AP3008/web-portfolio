import { site } from "@/content/profile";

export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: site + "/sitemap.xml" };
}
