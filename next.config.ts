import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100 % statique : `npm run build` génère le dossier `out/`,
  // déployable sur n'importe quel hébergeur (Vercel, Netlify, GitHub Pages, o2switch...).
  output: "export",
  // Garde les mêmes URLs que la version Django (/about/, /services/, /contact/).
  trailingSlash: true,
  images: { unoptimized: true },
  // Autorise `npm run dev` à servir ses scripts aux appareils du réseau local
  // (ex. tester sur son téléphone via http://192.168.1.x:3000). Sans ça, Next bloque
  // le JavaScript et les boutons (menu mobile, galerie...) ne réagissent pas.
  // N'a aucun effet sur le site en production.
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
