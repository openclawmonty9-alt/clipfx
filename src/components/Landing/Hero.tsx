import Link from "next/link";

export function Hero() {
  return (
    <section className="flex flex-col items-center px-4 pt-24 pb-16 text-center">
      <h1 className="max-w-3xl text-4xl font-bold leading-tight text-foreground sm:text-5xl">
        Turn What You Said Into Animated Inserts
      </h1>
      <p className="mt-4 max-w-xl text-lg text-zinc-400">
        Describe your content &rarr; get a branded 2-5 second overlay &rarr;
        drop into your video timeline
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/sign-up"
          className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition-colors"
        >
          Start Creating &mdash; Free
        </Link>
        <Link
          href="/generate"
          className="rounded-lg border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-300 hover:border-zinc-500 transition-colors"
        >
          Try the editor
        </Link>
      </div>
    </section>
  );
}
