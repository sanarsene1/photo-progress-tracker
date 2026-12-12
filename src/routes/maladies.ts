import { createFileRoute } from "@tanstack/react-router";
import { publicSiteResponse, staticPageHead } from "@/lib/static-site";

export const Route = createFileRoute("/maladies")({
  head: () => staticPageHead("Guide des maladies animales : signes, gravité et que faire | VetoCare", "Reconnaître les maladies des poules, chèvres, chiens, porcs, moutons, bovins et autres animaux : signes à repérer, gravité, premiers gestes et prévention.", "/maladies"),
  server: {
    handlers: {
      GET: async () => {
        const { default: html } = await import("../../public/site/maladies.html?raw");
        return publicSiteResponse(html);
      },
    },
  },
});
