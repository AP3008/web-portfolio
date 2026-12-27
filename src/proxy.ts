import { NextResponse, type NextRequest } from "next/server";
import { markdown } from "./lib/portfolioMarkdown";

export function proxy(request: NextRequest) {
  const page = markdown[request.nextUrl.pathname];
  const accept = request.headers.get("accept")?.toLowerCase() ?? "";
  const types = accept.split(",").map((part) => part.trim());
  function quality(type: string) {
    const entry = types.find((part) => part.split(";")[0].trim() === type);
    return entry ? Number(entry.match(/;\s*q=([^;]+)/)?.[1] ?? 1) : 0;
  }

  if (page && ["GET", "HEAD"].includes(request.method) && !request.headers.has("rsc")
      && quality("text/markdown") > quality("text/html")) {
    return new Response(page, {
      headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept", "Cache-Control": "private, no-store" },
    });
  }
  return NextResponse.next({ headers: { Vary: "Accept", "Cache-Control": "private, no-cache" } });
}

export const config = { matcher: ["/", "/2d", "/2d/about", "/2d/projects", "/2d/socials", "/3d"] };
