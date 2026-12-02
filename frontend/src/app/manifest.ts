import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "InternAI – AI-Based Smart Allocation Engine",
    short_name: "InternAI",
    description:
      "AI-Based Smart Allocation Engine for PM Internship Scheme (SIH25033).",
    start_url: "/",
    display: "standalone",
    background_color: "#090d16",
    theme_color: "#f97316",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
