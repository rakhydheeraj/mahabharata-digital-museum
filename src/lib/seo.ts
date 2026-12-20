export const SITE_NAME = "Mahabharata Universe";

/** Standard head() meta for a content page. */
export function pageMeta(title: string, description: string) {
  const full = `${title} | ${SITE_NAME}`;
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
