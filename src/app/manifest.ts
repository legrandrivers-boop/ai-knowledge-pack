import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: "#f8f7f2",
    description:
      "AI engineering company building practical AI products, services and open-source software.",
    display: "standalone",
    icons: [
      {
        sizes: "1254x1254",
        src: "/flint-nova-mark.png",
        type: "image/png",
      },
    ],
    name: "Flint Nova",
    scope: "/",
    short_name: "Flint Nova",
    start_url: "/",
    theme_color: "#f8f7f2",
  };
}
