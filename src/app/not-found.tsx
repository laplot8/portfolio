import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-xs tracking-wider text-primary">
        404 — NOT FOUND
      </span>
      <h1 className="mt-4 font-heading text-4xl font-semibold sm:text-5xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-4 max-w-md text-base text-muted-foreground">
        The page you&apos;re looking for was moved, renamed, or never
        existed in the first place.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </Button>
    </main>
  );
}
