// Copia o worker do MapLibre para /public (carregado sob demanda pelo mapa).
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
const { version } = JSON.parse(readFileSync("node_modules/maplibre-gl/package.json", "utf8"));
mkdirSync("public/vendor", { recursive: true });
copyFileSync("node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs", `public/vendor/maplibre-gl-worker-${version}.mjs`);
