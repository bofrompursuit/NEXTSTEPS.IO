import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Next Steps.IO",
    short_name: "Next Steps",
    description: "Voice-first life-transition coach with Peaches.",
    start_url: "/home",
    id: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#9fb59b",
    theme_color: "#9fb59b",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
