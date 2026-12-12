import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dr. Bindra Dental Care Centre & Cosmetology",
    short_name: "Dr. Bindra Dental",
    description:
      "Dental implants, smile designing, root canal, pediatric dentistry & facial aesthetics in Ambala Cantt.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#8e2442",
    icons: [
      { src: "/favicon.ico", sizes: "48x48 32x32 16x16", type: "image/x-icon" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
