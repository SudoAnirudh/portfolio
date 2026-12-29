import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Anirudh S | AI/ML & Agentic Systems Engineer",
    short_name: "Anirudh S",
    description:
      "Building Autonomous Agentic Workflows, Production GenAI Backends (FastAPI & pgvector), and Edge Machine Learning Systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F4EE",
    theme_color: "#6D4AFF",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
