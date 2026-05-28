import { CopyButton } from "./CopyButton";

type ShortUrlCardProps = {
  shortUrl: string;
};

export function ShortUrlCard({ shortUrl }: ShortUrlCardProps) {
  return (
    <section className="w-full rounded-md border border-stone-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
        Short URL
      </p>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={shortUrl}
          target="_blank"
          rel="noreferrer"
          className="min-w-0 flex-1 truncate rounded-md bg-stone-100 px-3 py-3 font-mono text-sm text-teal-800"
        >
          {shortUrl}
        </a>
        <CopyButton value={shortUrl} />
      </div>
    </section>
  );
}
