import { examplePrompts } from "@/examples/prompts";
import Link from "next/link";

export function DemoSection() {
  return (
    <section className="px-4 py-16 bg-zinc-950/50">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 text-center text-2xl font-bold text-foreground">
          Try these prompts
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {examplePrompts.slice(0, 6).map((ex) => (
            <Link
              key={ex.id}
              href={`/generate?prompt=${encodeURIComponent(ex.prompt)}`}
              className="group rounded-lg border border-zinc-800 bg-zinc-900 p-4 transition-colors hover:border-zinc-600"
            >
              <div
                className="mb-2 h-1 w-8 rounded-full"
                style={{ backgroundColor: ex.color }}
              />
              <p className="text-sm font-medium text-zinc-300 group-hover:text-foreground transition-colors">
                {ex.prompt}
              </p>
              <span className="mt-2 inline-block text-xs text-zinc-500">
                {ex.headline}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
