import type { NextConfig } from "next";

// STATIC=1 : export pur pour GitHub Pages (basePath = sous-chemin du projet).
// Sinon : serveur Next standalone (mode actuel, SQLite + routes API).
const isStatic = process.env.STATIC === "1";

const nextConfig: NextConfig = {
  output: isStatic ? "export" : "standalone",
  basePath: isStatic ? "/bibliotheque-therapeutique" : "",
  images: { unoptimized: isStatic },
  reactStrictMode: false,
};

export default nextConfig;
