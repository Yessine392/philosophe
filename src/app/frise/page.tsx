import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Frise } from "@/components/Frise";

export const metadata: Metadata = { title: "Frise chronologique" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Frise"
        title={
          <>
            Vingt-cinq siècles <span className="text-gilded italic">d&apos;un seul regard</span>
          </>
        }
      >
        Les philosophes par date de naissance, les grandes œuvres et les événements qui ont changé la pensée. Filtre par
        tradition, puis clique sur un nom pour découvrir sa pensée.
      </PageHeader>
      <Frise />
    </>
  );
}
