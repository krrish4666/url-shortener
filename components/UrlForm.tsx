"use client";

import { FormEvent, useState } from "react";
import { ShortUrlCard } from "./ShortUrlCard";

type ShortenResponse = {
  shortUrl?: string;
  error?: string;
};

export function UrlForm() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setShortUrl("");

    if (!url.trim()) {
      setError("Please enter a valid URL");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/shorten", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });
      const data = (await response.json()) as ShortenResponse;

      if (!response.ok || !data.shortUrl) {
        setError(data.error ?? "Something went wrong");
        return;
      }

      setShortUrl(data.shortUrl);
    } catch {
      setError("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full space-y-5">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="url"
            className="text-sm font-medium text-stone-700"
          >
            Destination URL
          </label>
          <input
            id="url"
            type="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://example.com/very/long/path"
            className="h-14 w-full rounded-md border border-stone-300 bg-white px-4 text-base text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-md bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-400"
        >
          {isSubmitting ? "Generating..." : "Shorten URL"}
        </button>
      </form>

      {error ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {shortUrl ? <ShortUrlCard shortUrl={shortUrl} /> : null}
    </div>
  );
}
