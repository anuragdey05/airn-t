import { useEffect, useRef } from "react";
import land from "../lib/landDots.json";

// Orthographic projection of Natural Earth land, sampled from world-atlas 110m.
const rad = Math.PI / 180;
const points = land.map(([lon, lat]) => [
  lon * rad,
  Math.cos(lat * rad),
  Math.sin(lat * rad),
]);
export function LocationGlobe({
  target,
  moving = false,
}: {
  target?: { latitude: number; longitude: number };
  moving?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef({ lon: 30, lat: 19, drag: false });
  useEffect(() => {
    const el = canvas.current,
      ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const size = 300,
      r = 130,
      dpr = Math.min(window.devicePixelRatio || 1, 2);
    el.width = el.height = size * dpr;
    ctx.scale(dpr, dpr);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0,
      previous = 0;
    let lastLon = NaN,
      lastLat = NaN;
    function paint(now: number) {
      if (!ctx) return;
      const v = view.current,
        dt = Math.min(48, now - previous);
      previous = now;
      if (!v.drag && target) {
        const f = reduced ? 1 : 1 - Math.exp(-dt / 235);
        v.lon += (((target.longitude - v.lon + 540) % 360) - 180) * f;
        v.lat += (target.latitude - v.lat) * f;
      } else if (moving && !reduced && !v.drag)
        v.lon = (v.lon + dt * 0.016) % 360;
      if (
        Math.abs(lastLon - v.lon) < 0.02 &&
        Math.abs(lastLat - v.lat) < 0.02
      ) {
        frame = requestAnimationFrame(paint);
        return;
      }
      lastLon = v.lon;
      lastLat = v.lat;
      ctx.clearRect(0, 0, size, size);
      const shade = ctx.createRadialGradient(115, 100, 18, 150, 150, r);
      shade.addColorStop(0, "#fcfbf3");
      shade.addColorStop(0.82, "#efeee2");
      shade.addColorStop(1, "#dedccd");
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.arc(150, 150, r, 0, 2 * Math.PI);
      ctx.fill();
      function project(l: number, c: number, s: number) {
        const x = c * Math.sin(l - v.lon * rad),
          depth = c * Math.cos(l - v.lon * rad),
          tilt = v.lat * rad;
        return [
          150 + r * x,
          150 - r * (s * Math.cos(tilt) - depth * Math.sin(tilt)),
          s * Math.sin(tilt) + depth * Math.cos(tilt),
        ];
      }
      ctx.fillStyle = "#77796a";
      ctx.beginPath();
      for (const [l, c, s] of points) {
        const [x, y, z] = project(l, c, s);
        if (z > 0) ctx.rect(x, y, 1 + z * 0.7, 1 + z * 0.7);
      }
      ctx.fill();
      if (target) {
        const [x, y, z] = project(
          target.longitude * rad,
          Math.cos(target.latitude * rad),
          Math.sin(target.latitude * rad),
        );
        if (z > 0) {
          ctx.fillStyle = "#aa4c33";
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, 2 * Math.PI);
          ctx.fill();
        }
      }
      frame = requestAnimationFrame(paint);
    }
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [target, moving]);
  const pointer = useRef([0, 0]);
  return (
    <canvas
      className="globe"
      ref={canvas}
      role="img"
      aria-label={
        target ? "Globe centered on your region" : "Rotatable world globe"
      }
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        pointer.current = [e.clientX, e.clientY];
        view.current.drag = true;
      }}
      onPointerMove={(e) => {
        if (!view.current.drag) return;
        const [x, y] = pointer.current;
        view.current.lon -= 0.5 * (e.clientX - x);
        view.current.lat = Math.max(
          -85,
          Math.min(85, view.current.lat + 0.4 * (e.clientY - y)),
        );
        pointer.current = [e.clientX, e.clientY];
      }}
      onLostPointerCapture={() => {
        view.current.drag = false;
      }}
    />
  );
}
