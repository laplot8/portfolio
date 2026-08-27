"use client";

import dynamic from "next/dynamic";

const CatMascot = dynamic(
  () => import("@/components/cat-mascot").then((m) => m.CatMascot),
  { ssr: false }
);

export function LazyCatMascot() {
  return <CatMascot />;
}
