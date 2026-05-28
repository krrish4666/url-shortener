export function normalizeUrl(input: string) {
  const trimmedUrl = input.trim();

  if (!trimmedUrl) {
    return null;
  }

  try {
    const parsedUrl = new URL(trimmedUrl);
    const hasValidProtocol =
      parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";

    if (!hasValidProtocol || !parsedUrl.hostname) {
      return null;
    }

    return parsedUrl.toString();
  } catch {
    return null;
  }
}
