import type { Redirect } from "next/dist/lib/load-custom-routes";
import { posts } from "./blog";

function sources(path: string): string[] {
  const encoded = encodeURI(path);
  return encoded === path ? [path] : [path, encoded];
}

function moved(source: string, destination: string): Redirect {
  return { source, destination, statusCode: 301 };
}

function bothSlashes(source: string, destination: string): Redirect[] {
  const path = source.endsWith("/") ? source.slice(0, -1) : source;
  return sources(path)
    .flatMap((variant) => [variant, `${variant}/`])
    .map((variant) => moved(variant, destination));
}

const canonicalPaths = [
  "/six-month-smiles",
  "/invisalign",
  "/sravnenie",
  "/quiz",
  "/rezultati",
  "/proces",
  "/za-nas",
  "/d-r-anita-radeva",
  "/d-r-miroslav-vasilev",
  "/kontakti",
  "/blog",
  "/faq",
  "/from-start-to-finish",
  "/contacts",
  "/prices",
  ...posts.map((post) => `/blog/${post.slug}`),
];

export function legacyRedirects(): Redirect[] {
  const articles = posts.flatMap((post) =>
    post.legacyPaths.flatMap((path) => bothSlashes(path, `/blog/${post.slug}`)),
  );

  return [
    ...bothSlashes("/ceni-i-finansirane", "/prices"),
    ...articles,
    ...bothSlashes("/ortodontia", "/blog"),
    moved("/ortodontia/:path*", "/blog"),
    moved("/ortodontia/:path*/", "/blog"),
    ...bothSlashes("/sitemap", "/blog"),
    ...canonicalPaths.map((path) => moved(`${path}/`, path)),
  ];
}
