import { Download, MessageSquare, Sparkles } from "lucide-react";

const STEPS = [
  {
    icon: MessageSquare,
    title: "Describe",
    description: "Tell us what you said on camera",
  },
  {
    icon: Sparkles,
    title: "Generate",
    description: "AI creates a matching animated insert",
  },
  {
    icon: Download,
    title: "Download",
    description: "Get a transparent overlay for your editor",
  },
] as const;

export function HowItWorks() {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-2xl font-bold text-foreground">
          How it works
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, description }, i) => (
            <div key={title} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800 text-blue-400">
                <Icon className="h-6 w-6" />
              </div>
              <span className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-500">
                Step {i + 1}
              </span>
              <h3 className="text-lg font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
