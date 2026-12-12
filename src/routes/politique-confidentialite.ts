import { createFileRoute } from "@tanstack/react-router";
import { publicSiteResponse, staticPageHead } from "@/lib/static-site";

export const Route = createFileRoute("/politique-confidentialite")({
  head: () => staticPageHead("Politique de confidentialité | VetoCare", "Les données que VetoCare collecte, pourquoi, où elles sont gardées, combien de temps, et comment demander leur suppression.", "/politique-confidentialite"),
  server: {
    handlers: {
      GET: async () => {
        const { default: html } = await import("../../public/site/politique-confidentialite.html?raw");
        return publicSiteResponse(html);
      },
    },
  },
});
