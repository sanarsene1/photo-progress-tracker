import { createFileRoute } from "@tanstack/react-router";
import { publicSiteResponse, staticPageHead } from "@/lib/static-site";

export const Route = createFileRoute("/quiz")({
  head: () => staticPageHead("Quiz vétérinaire | VetoCare", "Testez vos connaissances en santé animale : quiz par espèce, 4 niveaux, explication après chaque réponse.", "/quiz"),
  server: {
    handlers: {
      GET: async () => {
        const { default: html } = await import("../../public/site/quiz.html?raw");
        return publicSiteResponse(html);
      },
    },
  },
});
