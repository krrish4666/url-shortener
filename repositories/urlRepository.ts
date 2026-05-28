import { prisma } from "@/lib/prisma";

export function findByOriginalUrl(originalUrl: string) {
  return prisma.url.findUnique({
    where: { originalUrl },
  });
}

export function findByShortCode(shortCode: string) {
  return prisma.url.findUnique({
    where: { shortCode },
  });
}

export function createUrl(originalUrl: string, shortCode: string) {
  return prisma.url.create({
    data: {
      originalUrl,
      shortCode,
    },
  });
}
