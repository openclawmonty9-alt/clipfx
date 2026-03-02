"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { INSERT_TYPE_LABELS } from "@/lib/insert-types";
import { ArrowLeft, Code2, Download } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Generation {
  id: string;
  prompt: string;
  insertType: string | null;
  generatedCode: string;
  aspectRatio: string;
  durationSeconds: number;
  fps: number;
  createdAt: string;
}

export default function LibraryDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [item, setItem] = useState<Generation | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/library/${id}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setItem(data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
        <h1 className="text-xl font-medium">Not found</h1>
        <Link href="/library" className="mt-4 text-sm text-blue-400 hover:underline">
          Back to library
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/library"
          className="mb-6 inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to library
        </Link>

        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h1 className="text-lg font-semibold text-foreground">
                {item.prompt}
              </h1>
              <div className="mt-2 flex items-center gap-2 text-sm text-zinc-400">
                {item.insertType && (
                  <Badge className="bg-blue-500/10 text-blue-400">
                    {(INSERT_TYPE_LABELS as Record<string, string>)[item.insertType] ?? item.insertType}
                  </Badge>
                )}
                <span>{item.aspectRatio}</span>
                <span>{item.durationSeconds}s</span>
                <span>{item.fps} fps</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Button asChild variant="outline">
              <Link
                href={`/generate?prompt=${encodeURIComponent(item.prompt)}`}
              >
                <Code2 className="h-4 w-4" />
                Edit in generator
              </Link>
            </Button>
            <Button variant="outline" disabled>
              <Download className="h-4 w-4" />
              Download
            </Button>
          </div>

          <div className="mt-6">
            <h2 className="mb-2 text-sm font-medium text-zinc-400">
              Generated Code
            </h2>
            <pre className="max-h-80 overflow-auto rounded-md bg-zinc-900 p-4 text-xs text-zinc-300">
              {item.generatedCode}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
