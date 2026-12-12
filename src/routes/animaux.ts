import { createFileRoute } from "@tanstack/react-router";
import { publicSiteResponse, staticPageHead } from "@/lib/static-site";

export const Route = createFileRoute("/animaux")({
  head: () => staticPageHead("Fiches animaux : alimentation, habitat et maladies | VetoCare", "116 fiches animaux VetoCare : alimentation, habitat, rôle en élevage, maladies fréquentes et signes d’alerte, avec les 10 animaux les plus élevés en RDC.", "/animaux"),
  server: {
    handlers: {
      GET: async () => {
        const { default: html } = await import("../../public/site/animaux.html?raw");
        return publicSiteResponse(html);
      },
    },
  },
});
