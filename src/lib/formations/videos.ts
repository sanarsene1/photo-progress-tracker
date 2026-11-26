import type { ChapterVideo } from "./types";

/** Vidéos YouTube vérifiées, par formation puis par chapitre. Lues sur place, sans recherche YouTube. */
export const VIDEOS: Record<string, Record<string, ChapterVideo>> = {
  "premiers-secours": {
    c3: { id: "K5p3cUOPhTw", title: "Les gestes de premiers secours sur un chien", source: "Generali France" },
  },
  volailles: {
    c2: { id: "XIc3gZmMIOw", title: "Reconnaître les symptômes de la maladie de Newcastle", source: "Africa Breeding" },
  },
  porcs: {
    c2: { id: "TGji23qETsE", title: "La peste porcine africaine, un fléau pour les élevages", source: "euronews (en français)" },
  },
  "lapins-cobayes": {
    c2: { id: "cDraVd0R54k", title: "Lapin, l’œil qui pleure", source: "Dr Philippe Vanhée, vétérinaire" },
    c3: {
      id: "LWmLe3YcpGQ",
      title: "Castration d’un cobaye par un vétérinaire",
      source: "Dr Philippe Vanhée, vétérinaire",
      note: "Images de chirurgie. Cette opération se fait uniquement chez le vétérinaire, sous anesthésie : ne la tentez jamais vous-même.",
    },
  },
  "zoonoses-rage": {
    c2: { id: "-0yQjFE-Chc", title: "La rage expliquée par l’Institut Pasteur", source: "Institut Pasteur" },
  },
  reproduction: {
    c3: { id: "2Ylm0Kid-ns", title: "Les premiers soins au chevreau", source: "Simagri" },
  },
  pisciculture: {
    c2: { id: "DGJ6h3rmt0g", title: "Quelle densité pour un étang de tilapias ?", source: "Réussir l’Élevage en Afrique" },
    c3: { id: "rxBV9KnbRC4", title: "Prévenir les maladies chez le tilapia", source: "Afric Aqua+" },
  },
  "vaccination-compagnie": {
    c2: { id: "9H_LOrtU2zs", title: "La vaccination du chat", source: "Doctissimo" },
  },
  "nutrition-chien-chat": {
    c2: { id: "54O-1jjGqyU", title: "La bonne fréquence de repas pour votre animal", source: "Hill's Pet Nutrition France" },
  },
  parasites: {
    c3: { id: "TRpdKzlET9A", title: "Comment vermifuger son chien ?", source: "Pharma GDD" },
  },
  "signes-maladie": {
    c3: { id: "qwGfY1A2XBo", title: "10 symptômes qui justifient d’aller en urgence chez le vétérinaire", source: "Direct-Vet.fr" },
  },
  "chevres-moutons": {
    c1: { id: "UDUh0r5Dfio", title: "La peste des petits ruminants (PPR)", source: "vétos zone" },
  },
  bovins: {
    c3: { id: "hv1HWirDQwI", title: "Santé des élevages : anticiper, prévenir, innover", source: "INRAE" },
  },
  "bien-etre": {
    c1: { id: "UqBU6YOA2II", title: "Le bien-être des animaux d’élevage et la santé globale", source: "Agreenium" },
  },
  "auxiliaire-veterinaire": {
    c4: { id: "LK8G-sU6uJk", title: "Contention bovine sécurisée", source: "GDS de la Charente" },
  },
  "soins-infirmiers": {
    c2: { id: "J4G4OKJ9nXM", title: "Prise en charge d’une plaie en urgence", source: "Véto Inside" },
    c3: { id: "epjh3kCTq4Y", title: "Secourisme canin et félin : bandage de l’oreille", source: "Clebs Attitudes" },
  },
  epidemiologie: {
    c2: { id: "1e8W274vD_M", title: "Plateforme d’épidémiosurveillance en santé animale et zoonoses", source: "Agreenium" },
  },
};
