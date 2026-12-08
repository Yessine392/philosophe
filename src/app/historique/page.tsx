import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Historique } from "@/components/Historique";

export const metadata: Metadata = { title: "Mes échanges" };

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Mes échanges"
        title={
          <>
            Reprendre <span className="text-gilded italic">le fil</span>
          </>
        }
      >
        Tous tes dialogues, tes cercles et tes débats de l&apos;Agora, du plus récent au plus ancien. Un clic pour reprendre
        là où tu t&apos;étais arrêté.
      </PageHeader>
      <Historique />
    </>
  );
}
