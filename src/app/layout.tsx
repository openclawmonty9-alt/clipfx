import { ClerkProvider } from "@clerk/nextjs";
import { Metadata, Viewport } from "next";
import "../../styles/global.css";

export const metadata: Metadata = {
  title: "ClipFX — AI Insert Generator",
  description: "Generate animated inserts for your videos with AI",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

const clerkEnabled = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = (
    <html lang="en">
      <body className="bg-background">{children}</body>
    </html>
  );

  if (!clerkEnabled) return content;

  return <ClerkProvider>{content}</ClerkProvider>;
}
