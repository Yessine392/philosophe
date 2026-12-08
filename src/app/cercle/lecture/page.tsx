import type { Metadata } from "next";
import { Suspense } from "react";
import { CercleLecture } from "@/components/CercleLecture";

export const metadata: Metadata = { title: "Le Cercle · Lecture" };

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-[100svh]" />}>
      <CercleLecture />
    </Suspense>
  );
}
