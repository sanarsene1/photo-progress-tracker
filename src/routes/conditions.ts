import { createFileRoute } from "@tanstack/react-router";
import { publicSiteResponse, staticPageHead } from "@/lib/static-site";

export const Route = createFileRoute("/conditions")({
  head: () => staticPageHead("Conditions d’utilisation | VetoCare", "Les règles d’utilisation de VetoCare, du compte, des formations et des brevets (certificats de formation, non diplômants).", "/conditions"),
  server: {
    handlers: {
      GET: async () => {
        const { default: html } = await import("../../public/site/conditions.html?raw");
        return publicSiteResponse(html);
      },
    },
  },
});
