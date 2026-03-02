"use client";

import { Badge } from "@/components/ui/badge";
import { INSERT_TYPE_LABELS } from "@/lib/insert-types";
import { Clock, ImageOff } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Generation {
  id: string;
  prompt: string;
  insertType: string | null;
  thumbnailUrl: string | null;
  durationSeconds: number;
  aspectRatio: string;
  createdAt: string;
}

function timeAgo(dateStr: string) {
  const seconds = Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / 1000,
  );
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function LibraryPage() {
  const [items, setItems] = useState<Generation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/library?limit=40")
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((data) => setItems(data.items))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link
              href="/generate"
              className="mb-2 inline-block text-sm text-zinc-400 hover:text-zinc-300"
            >
              &larr; Back to editor
            </Link>
            <h1 className="text-2xl font-bold text-foreground">
              Insert Library
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Your saved generations
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <ImageOff className="mb-4 h-12 w-12 text-zinc-600" />
            <h2 className="text-lg font-medium text-zinc-400">
              No inserts yet
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Generate your first insert to see it here.
            </p>
            <Link
              href="/generate"
              className="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
            >
              Create insert
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/library/${item.id}`}
                className="group rounded-lg border border-zinc-800 bg-zinc-950 p-3 transition-colors hover:border-zinc-700"
              >
                <div className="mb-3 aspect-video overflow-hidden rounded-md bg-zinc-900">
                  {item.thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.thumbnailUrl}
                      alt={item.prompt}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-zinc-700">
                      <ImageOff className="h-8 w-8" />
                    </div>
                  )}
                </div>
                <p className="mb-2 line-clamp-2 text-sm text-zinc-300">
                  {item.prompt.length > 60
                    ? item.prompt.slice(0, 60) + "..."
                    : item.prompt}
                </p>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  {item.insertType && (
                    <Badge className="bg-blue-500/10 text-blue-400">
                      {(INSERT_TYPE_LABELS as Record<string, string>)[item.insertType] ?? item.insertType}
                    </Badge>
                  )}
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {item.durationSeconds}s
                  </span>
                  <span className="ml-auto">{timeAgo(item.createdAt)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
