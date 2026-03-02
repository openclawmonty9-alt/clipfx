import { DemoSection } from "@/components/Landing/DemoSection";
import { Hero } from "@/components/Landing/Hero";
import { HowItWorks } from "@/components/Landing/HowItWorks";
import { Pricing } from "@/components/Landing/Pricing";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Minimal header */}
      <header className="flex items-center justify-between px-6 py-4">
        <span className="text-lg font-bold text-foreground">ClipFX</span>
        <div className="flex items-center gap-4 text-sm">
          <Link
            href="/pricing"
            className="text-zinc-400 hover:text-foreground transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/sign-in"
            className="text-zinc-400 hover:text-foreground transition-colors"
          >
            Sign in
          </Link>
        </div>
      </header>

      <Hero />
      <DemoSection />
      <HowItWorks />
      <Pricing />

      {/* Footer */}
      <footer className="border-t border-zinc-800 px-4 py-8 text-center text-xs text-zinc-500">
        &copy; {new Date().getFullYear()} ClipFX. Built with Remotion &amp;
        Next.js.
      </footer>
    </div>
  );
}
