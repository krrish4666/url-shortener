import { notFound, redirect } from "next/navigation";
import { resolveShortCode } from "@/services/urlService";

export async function GET(
  _request: Request,
  context: RouteContext<"/[code]">,
) {
  const { code } = await context.params;
  const url = await resolveShortCode(code);

  if (!url) {
    notFound();
  }

  redirect(url.originalUrl);
}
