import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Cercle } from "@/components/Cercle";

export const metadata: Metadata = { title: "Le Cercle" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Le Cercle"
        title={
          <>
            Une phrase, <span className="text-gilded italic">plusieurs siècles</span>
          </>
        }
      >
        Écris une phrase, puis laisse un, cinq ou tous les philosophes y répondre, chacun dans sa voix et dans le tableau de
        son époque. Tire-les au sort ou choisis-les, lis-les une à une, et emporte toutes les réponses.
      </PageHeader>
      <Suspense fallback={<div className="min-h-[40rem]" />}>
        <Cercle />
      </Suspense>
    </>
  );
}
