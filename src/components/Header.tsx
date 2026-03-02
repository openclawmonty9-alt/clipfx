"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface HeaderProps {
  asLink?: boolean;
}

const NAV_LINKS = [
  { href: "/generate", label: "Generate" },
  { href: "/library", label: "Library" },
  { href: "/brand-kit", label: "Brand Kit" },
  { href: "/pricing", label: "Pricing" },
] as const;

export function Header({ asLink = false }: HeaderProps) {
  const [usage, setUsage] = useState<{
    generationCount: number;
    limit: number;
    planName: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/usage")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setUsage(data);
      })
      .catch(() => {});
  }, []);

  const logo = (
    <span className="text-lg font-bold text-white font-sans">ClipFX</span>
  );

  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-6">
        {asLink ? (
          <Link
            href="/"
            className="hover:opacity-80 transition-opacity"
          >
            {logo}
          </Link>
        ) : (
          logo
        )}
        <nav className="hidden items-center gap-4 sm:flex">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm text-zinc-400 hover:text-foreground transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        {usage && (
          <span className="text-xs text-zinc-500">
            {usage.generationCount}/{usage.limit} inserts
          </span>
        )}
        <Link
          href="/sign-in"
          className="text-sm text-zinc-400 hover:text-foreground transition-colors"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
}
