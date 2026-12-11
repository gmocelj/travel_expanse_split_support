import { llmsTxt } from "@/lib/llms-txt"

export const dynamic = "force-static"

/** /llms.txt, written into the static export at build time. */
export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
