"use client";

import { Header } from "./Header";

interface PageLayoutProps {
  children: React.ReactNode;
  rightContent?: React.ReactNode;
  showLogoAsLink?: boolean;
}

export function PageLayout({
  children,
  showLogoAsLink = false,
}: PageLayoutProps) {
  return (
    <div className="h-screen w-screen bg-background flex flex-col">
      <header className="flex items-center py-4 px-6 shrink-0 border-b border-zinc-800/50">
        <Header asLink={showLogoAsLink} />
      </header>
      {children}
    </div>
  );
}
