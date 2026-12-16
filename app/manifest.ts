import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Turno | Horarios de equipo",
    short_name: "Turno",
    description: "Consulta los horarios semanales de tu equipo.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f7f9f7",
    theme_color: "#c8102e",
    icons: [
      {
        src: "/icons/kfc-chicken-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/kfc-chicken-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/turno-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
