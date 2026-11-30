/**
 * Cidade fictícia gerada por código para a demonstração do mapa.
 * Não depende de servidores de mapas externos (rápido, sem custo e sem
 * rastreio de terceiros) e deixa claro que o trajeto é simulado.
 */
import type { FeatureCollection, LineString, Polygon, Position } from "geojson";

export const STEP = 0.0022;
const NX = 12;
const NY = 8;

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const p = (ix: number, iy: number): Position => [ix * STEP, iy * STEP];

// Rio: curva que atravessa a cidade
const riverPath: Position[] = Array.from({ length: 60 }, (_, k) => {
  const x = -NX * STEP - 0.004 + (k / 59) * (2 * NX * STEP + 0.008);
  const y = Math.sin(x * 260) * 0.0035 - x * 0.35 - 0.0042;
  return [x, y];
});

function nearRiver(x: number, y: number) {
  return riverPath.some(([rx, ry]) => Math.hypot(rx - x, ry - y) < STEP * 1.05);
}

export function buildCity() {
  const r = rng(7);
  const blocks: FeatureCollection<Polygon, { kind: string; h: number }> = { type: "FeatureCollection", features: [] };
  for (let ix = -NX; ix < NX; ix++) {
    for (let iy = -NY; iy < NY; iy++) {
      const cx = (ix + 0.5) * STEP;
      const cy = (iy + 0.5) * STEP;
      if (nearRiver(cx, cy)) continue;
      const park = r() < 0.07;
      const inset = STEP * (ix % 4 === 0 || iy % 4 === 0 ? 0.16 : 0.11);
      // às vezes divide a quadra em dois lotes
      const split = !park && r() < 0.45;
      const x0 = ix * STEP + inset, x1 = (ix + 1) * STEP - inset;
      const y0 = iy * STEP + inset, y1 = (iy + 1) * STEP - inset;
      const rects: [number, number, number, number][] = split
        ? r() < 0.5
          ? [[x0, y0, (x0 + x1) / 2 - STEP * 0.03, y1], [(x0 + x1) / 2 + STEP * 0.03, y0, x1, y1]]
          : [[x0, y0, x1, (y0 + y1) / 2 - STEP * 0.03], [x0, (y0 + y1) / 2 + STEP * 0.03, x1, y1]]
        : [[x0, y0, x1, y1]];
      for (const [a, b, c, d] of rects) {
        blocks.features.push({
          type: "Feature",
          properties: { kind: park ? "park" : "block", h: r() },
          geometry: { type: "Polygon", coordinates: [[[a, b], [c, b], [c, d], [a, d], [a, b]]] },
        });
      }
    }
  }

  const roads: FeatureCollection<LineString, { major: boolean }> = { type: "FeatureCollection", features: [] };
  for (let ix = -NX; ix <= NX; ix++) {
    roads.features.push({
      type: "Feature",
      properties: { major: ix % 4 === 0 },
      geometry: { type: "LineString", coordinates: [p(ix, -NY), p(ix, NY)] },
    });
  }
  for (let iy = -NY; iy <= NY; iy++) {
    roads.features.push({
      type: "Feature",
      properties: { major: iy % 4 === 0 },
      geometry: { type: "LineString", coordinates: [p(-NX, iy), p(NX, iy)] },
    });
  }

  const river: FeatureCollection<LineString> = {
    type: "FeatureCollection",
    features: [{ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: riverPath } }],
  };

  return { blocks, roads, river };
}

/** Trajeto simulado, sempre pelas ruas (cantos em cruzamentos). */
export const routeWaypoints: Position[] = [
  p(-9, -6), p(-9, -2), p(-4, -2), p(-4, 0), p(0, 0), p(0, 4), p(5, 4), p(5, 2), p(9, 2), p(9, 6),
];

/** Índice do ponto onde o veículo faz uma parada na simulação. */
export const STOP_AT = 4;

export const bounds: [Position, Position] = [p(-NX, -NY), p(NX, NY)];
