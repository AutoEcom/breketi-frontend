import type { Metadata } from "next";

export function pageMeta(title: string, description: string, canonical: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical },
  };
}
