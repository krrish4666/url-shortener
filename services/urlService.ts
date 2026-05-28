import { Prisma } from "@prisma/client";
import {
  createUrl,
  findByOriginalUrl,
  findByShortCode,
} from "@/repositories/urlRepository";
import { MAX_SHORT_CODE_ATTEMPTS } from "@/utils/constants";
import { generateShortCode } from "@/utils/generateShortCode";
import { normalizeUrl } from "@/utils/validateUrl";

export class UrlValidationError extends Error {
  constructor(message = "Please enter a valid URL") {
    super(message);
    this.name = "UrlValidationError";
  }
}

export function getBaseUrl() {
  return (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

export async function shortenUrl(inputUrl: string) {
  const originalUrl = normalizeUrl(inputUrl);

  if (!originalUrl) {
    throw new UrlValidationError();
  }

  const existingUrl = await findByOriginalUrl(originalUrl);

  if (existingUrl) {
    return {
      shortCode: existingUrl.shortCode,
      shortUrl: `${getBaseUrl()}/${existingUrl.shortCode}`,
    };
  }

  for (let attempt = 0; attempt < MAX_SHORT_CODE_ATTEMPTS; attempt += 1) {
    const shortCode = generateShortCode();

    try {
      const url = await createUrl(originalUrl, shortCode);

      return {
        shortCode: url.shortCode,
        shortUrl: `${getBaseUrl()}/${url.shortCode}`,
      };
    } catch (error) {
      if (isUniqueShortCodeCollision(error)) {
        continue;
      }

      if (isUniqueOriginalUrlCollision(error)) {
        const url = await findByOriginalUrl(originalUrl);

        if (url) {
          return {
            shortCode: url.shortCode,
            shortUrl: `${getBaseUrl()}/${url.shortCode}`,
          };
        }
      }

      throw error;
    }
  }

  throw new Error("Unable to generate a unique short code");
}

export async function resolveShortCode(shortCode: string) {
  if (!shortCode.trim()) {
    return null;
  }

  return findByShortCode(shortCode);
}

function isUniqueShortCodeCollision(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002" &&
    Array.isArray(error.meta?.target) &&
    error.meta.target.includes("short_code")
  );
}

function isUniqueOriginalUrlCollision(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002" &&
    Array.isArray(error.meta?.target) &&
    error.meta.target.includes("original_url")
  );
}
