import { NextResponse, type NextRequest } from "next/server";
import { jackets } from "@/data/jackets";

const slugs = new Set(jackets.map((j) => j.slug));

/** Unknown jacket links get a real 404 status, not a streamed soft 404. */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (!slugs.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
}

export const config = {
  matcher: "/jackets/:slug",
};
