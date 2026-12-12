/** Public HTML pages remain the single content source for the short URLs. */
const pages = [
  "animaux", "maladies", "conseils", "quiz", "a-propos", "conditions",
  "mentions-legales", "politique-confidentialite", "questions-reponses",
] as const;

export function shortSiteHref(href: string): string {
  const match = /^(?:\/site\/)?(index|[a-z-]+)(?:\.html)?([?#].*)?$/.exec(href);
  if (!match) return href;
  const name = match[1];
  const suffix = match[2] ?? "";
  if (name === "index") return `/${suffix}`;
  if (!pages.some((page) => page === name)) return href;
  return `/${name}${suffix}`;
}

export function publicSiteHtml(html: string): string {
  let result = html.replace("<head>", '<head><base href="/site/">');
  result = result.replace(/href="([^"]+)"/g, (original: string, href: string) =>
    `href="${shortSiteHref(href)}"`,
  );
  for (const page of pages) {
    result = result.replaceAll(`https://vetocare.space/site/${page}`, `https://vetocare.space/${page}`);
    // Inline scripts create species-specific cross-links after the page loads.
    result = result.replaceAll(`href="${page}.html?`, `href="/${page}?`);
  }
  if (!result.includes('href="/questions-reponses"')) {
    result = result.replace('<p class="ft-legal">', '<p class="ft-legal"><a href="/questions-reponses">Questions-réponses</a>');
  }
  return result;
}

export function publicSiteResponse(html: string): Response {
  return new Response(publicSiteHtml(html), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

export function staticPageHead(title: string, description: string, pathname: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `https://vetocare.space${pathname}` }],
  };
}