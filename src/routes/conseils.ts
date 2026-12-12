import { createFileRoute } from "@tanstack/react-router";
import { publicSiteResponse, staticPageHead } from "@/lib/static-site";

export const Route = createFileRoute("/conseils")({
  head: () => staticPageHead("Conseils vétérinaires : prévention, hygiène et alimentation | VetoCare", "Conseils pratiques de prévention pour poules, chèvres, chiens, porcs, moutons, bovins et autres animaux : vaccination, parasites, hygiène, alimentation et logement.", "/conseils"),
  server: {
    handlers: {
      GET: async () => {
        const { default: html } = await import("../../public/site/conseils.html?raw");
        return publicSiteResponse(html);
      },
    },
  },
});
