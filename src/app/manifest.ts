import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Philosophe — Deviens philosophe en dialoguant avec les siècles",
    short_name: "Philosophe",
    description:
      "Parcours, concepts et dialogues avec plus de cinquante philosophes de tous les siècles, incarnés par l'IA.",
    lang: "fr",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#06060b",
    theme_color: "#06060b",
    categories: ["education", "books"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Parler à Socrate", url: "/dialogue/socrate" },
      { name: "Le Cercle", url: "/cercle" },
      { name: "Parcours", url: "/parcours" },
    ],
  };
}
