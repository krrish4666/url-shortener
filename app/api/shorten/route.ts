import { shortenUrl, UrlValidationError } from "@/services/urlService";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { url?: unknown };

    if (typeof body.url !== "string") {
      return Response.json(
        { error: "Please enter a valid URL" },
        { status: 400 },
      );
    }

    const result = await shortenUrl(body.url);

    return Response.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError || error instanceof UrlValidationError) {
      return Response.json(
        { error: "Please enter a valid URL" },
        { status: 400 },
      );
    }

    console.error(error);

    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}
