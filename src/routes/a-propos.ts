import { createFileRoute } from "@tanstack/react-router";
import { publicSiteResponse, staticPageHead } from "@/lib/static-site";

export const Route = createFileRoute("/a-propos")({
  head: () => staticPageHead("À propos de VetoCare | Projet éducatif en santé animale", "VetoCare est un projet éducatif consacré à la médecine et à la santé animales, pour les étudiants, les éleveurs et les passionnés d’animaux.", "/a-propos"),
  server: {
    handlers: {
      GET: async () => {
        const { default: html } = await import("../../public/site/a-propos.html?raw");
        return publicSiteResponse(html);
      },
    },
  },
});
