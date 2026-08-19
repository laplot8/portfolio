"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-xs tracking-wider text-destructive">
        SOMETHING BROKE
      </span>
      <h1 className="mt-4 font-heading text-4xl font-semibold sm:text-5xl">
        Unexpected error
      </h1>
      <p className="mt-4 max-w-md text-base text-muted-foreground">
        Something went wrong loading this page. Try again, or refresh the
        browser.
      </p>
      <Button onClick={() => retry()} className="mt-8">
        <RotateCcw size={16} />
        Try again
      </Button>
    </main>
  );
}
