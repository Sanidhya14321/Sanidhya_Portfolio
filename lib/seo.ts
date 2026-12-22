import type { Metadata } from "next";

export const siteUrl = "https://sanidhyavats.me";
export const siteTitle = "Sanidhya Vats — AI & Machine Learning Engineer";
export const siteDescription = "Portfolio of Sanidhya Vats, an AI and machine learning engineer in Delhi. Explore coding agents, LLM and RAG systems, deep learning lessons, and AI evaluation tools.";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, siteName: "Sanidhya Vats", type: "website", locale: "en_IN",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteTitle }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}
