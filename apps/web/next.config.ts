import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // El POS se instala como PWA. Las cabeceras de seguridad se endurecen
  // en la Fase 11 (Produccion), cuando exista el dominio definitivo.
  poweredByHeader: false,
};

export default nextConfig;
