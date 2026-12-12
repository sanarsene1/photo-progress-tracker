import { createFileRoute } from "@tanstack/react-router";
import { publicSiteResponse, staticPageHead } from "@/lib/static-site";

export const Route = createFileRoute("/mentions-legales")({
  head: () => staticPageHead("Mentions légales | VetoCare", "Éditeur du site VetoCare, contact et hébergeur.", "/mentions-legales"),
  server: {
    handlers: {
      GET: async () => {
        const { default: html } = await import("../../public/site/mentions-legales.html?raw");
        return publicSiteResponse(html);
      },
    },
  },
});
