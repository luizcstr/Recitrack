"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import * as maplibregl from "maplibre-gl";
import type { GeoJSONSource, Map as MLMap, StyleSpecification } from "maplibre-gl";
import { useEffect, useRef } from "react";
import type { Position } from "geojson";
import { buildCity, routeWaypoints, STOP_AT, bounds } from "@/components/map/city";
import { version as maplibreVersion } from "maplibre-gl/package.json";

maplibregl.setWorkerUrl(`/vendor/maplibre-gl-worker-${maplibreVersion}.mjs`);

export type SimEvent = { kind: "start" | "stop" | "resume" | "arrive"; at: number };
export type SimState = {
  progress: number; // 0..1
  moving: boolean;
  distanceKm: number;
  totalKm: number;
};

type Props = {
  playing: boolean;
  resetKey: number;
  recenterKey: number;
  onState: (s: SimState) => void;
  onEvent: (e: SimEvent) => void;
  onReady: () => void;
};

const SPEED_KM_S = 0.45; // velocidade da simulação (km por segundo de animação)
const STOP_MS = 2600;

function km(a: Position, b: Position) {
  const R = 6371;
  const dLat = ((b[1] - a[1]) * Math.PI) / 180;
  const dLon = ((b[0] - a[0]) * Math.PI) / 180;
  const lat = ((a[1] + b[1]) / 2) * (Math.PI / 180);
  return R * Math.hypot(dLat, dLon * Math.cos(lat));
}

function buildStyle(): StyleSpecification {
  const css = (v: string) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const { blocks, roads, river } = buildCity();
  const signal = css("--signal") || "#35f0a8";
  return {
    version: 8,
    sources: {
      blocks: { type: "geojson", data: blocks },
      roads: { type: "geojson", data: roads },
      river: { type: "geojson", data: river },
      trail: { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: [] } } },
      route: {
        type: "geojson",
        data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: routeWaypoints } },
      },
      endpoints: {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: [
            { type: "Feature", properties: { k: "start" }, geometry: { type: "Point", coordinates: routeWaypoints[0] } },
            { type: "Feature", properties: { k: "end" }, geometry: { type: "Point", coordinates: routeWaypoints.at(-1)! } },
          ],
        },
      },
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#080c11" } },
      {
        id: "river",
        type: "line",
        source: "river",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#0e2a3d", "line-width": ["interpolate", ["exponential", 2], ["zoom"], 13, 14, 17, 120] },
      },
      {
        id: "roads-minor",
        type: "line",
        source: "roads",
        filter: ["!", ["get", "major"]],
        paint: { "line-color": "#121b24", "line-width": ["interpolate", ["exponential", 2], ["zoom"], 13, 2, 17, 26] },
      },
      {
        id: "roads-major",
        type: "line",
        source: "roads",
        filter: ["get", "major"],
        paint: { "line-color": "#17222d", "line-width": ["interpolate", ["exponential", 2], ["zoom"], 13, 4, 17, 48] },
      },
      {
        id: "blocks",
        type: "fill",
        source: "blocks",
        paint: {
          "fill-color": [
            "case",
            ["==", ["get", "kind"], "park"],
            "#0c2219",
            ["interpolate", ["linear"], ["get", "h"], 0, "#0d141b", 1, "#131c26"],
          ],
          "fill-outline-color": "#1b2733",
        },
      },
      {
        id: "route-base",
        type: "line",
        source: "route",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#24313e", "line-width": ["interpolate", ["linear"], ["zoom"], 13, 3, 17, 10], "line-dasharray": [1, 1.6] },
      },
      {
        id: "trail-glow",
        type: "line",
        source: "trail",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": signal, "line-opacity": 0.25, "line-blur": 6, "line-width": ["interpolate", ["linear"], ["zoom"], 13, 10, 17, 24] },
      },
      {
        id: "trail",
        type: "line",
        source: "trail",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": signal, "line-width": ["interpolate", ["linear"], ["zoom"], 13, 3, 17, 7] },
      },
      {
        id: "endpoints",
        type: "circle",
        source: "endpoints",
        paint: {
          "circle-radius": 6,
          "circle-color": "#080c11",
          "circle-stroke-width": 2.5,
          "circle-stroke-color": ["case", ["==", ["get", "k"], "end"], signal, "#7d8c9b"],
        },
      },
    ],
  };
}

const SEGS = routeWaypoints.slice(1).map((b, i) => ({ a: routeWaypoints[i], b, len: km(routeWaypoints[i], b) }));
const total = SEGS.reduce((s, x) => s + x.len, 0);
const stopDist = SEGS.slice(0, STOP_AT).reduce((s, x) => s + x.len, 0);

export default function TrackingMap({ playing, resetKey, recenterKey, onState, onEvent, onReady }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const marker = useRef<maplibregl.Marker | null>(null);
  const playingRef = useRef(playing);
  const cb = useRef({ onState, onEvent, onReady });
  useEffect(() => {
    cb.current = { onState, onEvent, onReady };
  });

  // estado da simulação
  const sim = useRef({ dist: 0, stoppedUntil: 0, stopDone: false, started: false, arrived: false });


  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    sim.current = { dist: 0, stoppedUntil: 0, stopDone: false, started: false, arrived: false };
  }, [resetKey]);

  useEffect(() => {
    map.current?.fitBounds(bounds as [[number, number], [number, number]], { padding: 24, duration: 700 });
  }, [recenterKey]);

  useEffect(() => {
    if (!el.current) return;
    const m = new maplibregl.Map({
      container: el.current,
      style: buildStyle(),
      bounds: bounds as [[number, number], [number, number]],
      fitBoundsOptions: { padding: 24 },
      attributionControl: false,
      cooperativeGestures: true,
      dragRotate: false,
      pitchWithRotate: false,
      maxZoom: 17.5,
      minZoom: 12.5,
      locale: {
        "CooperativeGesturesHandler.WindowsHelpText": "Use Ctrl + rolagem para dar zoom no mapa",
        "CooperativeGesturesHandler.MacHelpText": "Use ⌘ + rolagem para dar zoom no mapa",
        "CooperativeGesturesHandler.MobileHelpText": "Use dois dedos para mover o mapa",
        "Map.Title": "Mapa da simulação",
        "NavigationControl.ZoomIn": "Aproximar",
        "NavigationControl.ZoomOut": "Afastar",
      },
    });
    m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    map.current = m;

    const dot = document.createElement("div");
    dot.setAttribute("aria-hidden", "true");
    dot.innerHTML = `
      <div style="position:relative;width:44px;height:44px;display:grid;place-items:center">
        <span class="ping-soft" style="position:absolute;inset:14px;border-radius:999px;background:var(--signal)"></span>
        <span data-heading style="position:relative;width:28px;height:28px;border-radius:999px;background:var(--signal);box-shadow:0 0 0 4px #080c11,0 0 24px var(--signal);display:grid;place-items:center;transition:transform .25s">
          <svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 3l7 18-7-4-7 4z" fill="#032016"/></svg>
        </span>
      </div>`;
    marker.current = new maplibregl.Marker({ element: dot }).setLngLat(routeWaypoints[0] as [number, number]).addTo(m);

    let raf = 0;
    let last = performance.now();
    let lastReport = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const s = sim.current;
      let moving = false;

      if (playingRef.current && !s.arrived) {
        if (!s.started) {
          s.started = true;
          cb.current.onEvent({ kind: "start", at: Date.now() });
        }
        if (s.stoppedUntil) {
          if (now >= s.stoppedUntil) {
            s.stoppedUntil = 0;
            cb.current.onEvent({ kind: "resume", at: Date.now() });
          }
        } else {
          s.dist = Math.min(total, s.dist + (SPEED_KM_S * dt) / 1000);
          moving = true;
          if (!s.stopDone && s.dist >= stopDist) {
            s.dist = stopDist;
            s.stopDone = true;
            s.stoppedUntil = now + STOP_MS;
            cb.current.onEvent({ kind: "stop", at: Date.now() });
          }
          if (s.dist >= total) {
            s.arrived = true;
            moving = false;
            cb.current.onEvent({ kind: "arrive", at: Date.now() });
          }
        }
      }

      // posição atual e rastro
      let d = s.dist;
      const trail: Position[] = [routeWaypoints[0]];
      let pos = routeWaypoints[0];
      let heading = 0;
      for (const seg of SEGS) {
        heading = (Math.atan2(seg.b[0] - seg.a[0], seg.b[1] - seg.a[1]) * 180) / Math.PI;
        if (d <= seg.len) {
          const t = seg.len ? d / seg.len : 0;
          pos = [seg.a[0] + (seg.b[0] - seg.a[0]) * t, seg.a[1] + (seg.b[1] - seg.a[1]) * t];
          trail.push(pos);
          break;
        }
        d -= seg.len;
        trail.push(seg.b);
        pos = seg.b;
      }
      marker.current?.setLngLat(pos as [number, number]);
      const h = dot.querySelector<HTMLElement>("[data-heading]");
      if (h) h.style.transform = `rotate(${heading}deg)`;
      (m.getSource("trail") as GeoJSONSource | undefined)?.setData({
        type: "Feature",
        properties: {},
        geometry: { type: "LineString", coordinates: trail },
      });

      if (now - lastReport > 120) {
        lastReport = now;
        cb.current.onState({ progress: s.dist / total, moving, distanceKm: s.dist, totalKm: total });
      }
      raf = requestAnimationFrame(tick);
    };

    m.on("load", () => {
      cb.current.onReady();
      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelAnimationFrame(raf);
      m.remove();
      map.current = null;
    };
  }, []);

  return (
    <div className="absolute inset-0">
      <div ref={el} className="size-full" />
    </div>
  );
}
