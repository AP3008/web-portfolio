import { markdown } from "@/lib/portfolioMarkdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(markdown["/"]);
}
