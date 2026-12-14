import type { Metadata } from "next";
import { Suspense } from "react";
import { Atelier } from "@/components/atelier/Atelier";

export const metadata: Metadata = { title: "L'Atelier" };

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-[100svh]" />}>
      <Atelier />
    </Suspense>
  );
}
