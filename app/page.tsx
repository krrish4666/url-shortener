import { UrlForm } from "@/components/UrlForm";

export default function Home() {
  return (
    <div className="min-h-full bg-stone-50">
      <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-5 py-12 sm:px-8">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
            URL Shortener
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-normal text-stone-950 sm:text-5xl">
            Short links, cleanly generated.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600">
            Paste a long URL and get a shareable short link that reuses existing
            records for duplicates.
          </p>
        </header>

        <UrlForm />
      </main>
    </div>
  );
}
