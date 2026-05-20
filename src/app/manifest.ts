import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: "#F8FAFC",
    description:
      "A calm mobile-first expense tracker for personal and shared household spending.",
    display: "standalone",
    icons: [
      {
        sizes: "192x192",
        src: "/icon.svg",
        type: "image/svg+xml",
      },
      {
        sizes: "512x512",
        src: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    name: "Personal Shared Budget",
    short_name: "Shared Budget",
    start_url: "/",
    theme_color: "#10B981",
  };
}
