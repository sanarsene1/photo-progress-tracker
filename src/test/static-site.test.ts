import { describe, expect, it } from "vitest";
import { publicSiteHtml, shortSiteHref } from "../lib/static-site";

describe("Public short URLs", () => {
  it("preserves species and fiche selection when shortening links", () => {
    expect(shortSiteHref("maladies.html?c=poules&k=poules-maladie-de-newcastle")).toBe("/maladies?c=poules&k=poules-maladie-de-newcastle");
    expect(shortSiteHref("/site/conseils?c=chiens#guide")).toBe("/conseils?c=chiens#guide");
  });
  it("keeps assets, external destinations and account URLs unchanged", () => {
    for (const href of ["assets/style.css", "https://example.org/maladies.html", "/mon-compte?tab=profil", "#ml-lib"]) {
      expect(shortSiteHref(href)).toBe(href);
    }
  });
  it("resolves relative media against the existing static directory", () => {
    const html = publicSiteHtml('<html><head></head><body><a href="quiz.html?sp=poules">Quiz</a></body></html>');
    expect(html).toContain('<base href="/site/">');
    expect(html).toContain('href="/quiz?sp=poules"');
  });
});