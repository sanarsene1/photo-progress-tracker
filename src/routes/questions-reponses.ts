import { createFileRoute } from "@tanstack/react-router";
import { publicSiteResponse, staticPageHead } from "@/lib/static-site";

export const Route = createFileRoute("/questions-reponses")({
  head: () => staticPageHead("Questions-réponses sur la santé animale | VetoCare", "Fiches maladies, prévention, quiz et formations : les réponses de VetoCare pour les propriétaires d’animaux, les éleveurs et les étudiants.", "/questions-reponses"),
  server: {
    handlers: {
      GET: async () => {
        const { default: html } = await import("../../public/site/questions-reponses.html?raw");
        return publicSiteResponse(html);
      },
    },
  },
});
