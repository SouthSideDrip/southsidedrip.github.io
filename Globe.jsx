import React, { useEffect, useRef } from "react";
import atlas from "world-atlas/land-50m.json";
import { feature } from "topojson-client";
const pi = Math.PI,
  s = Math.sin,
  c = Math.cos;
// Sample the Natural Earth land mask on a sphere at roughly equal intervals.
function earth() {
  const m = document.createElement("canvas");
  m.width = 1440;
  m.height = 720;
  const b = m.getContext("2d", { willReadFrequently: true });
  for (const rings of feature(atlas, atlas.objects.land).features[0].geometry
    .coordinates) {
    b.beginPath();
    for (const ring of rings) {
      ring.forEach(([x, y], i) =>
        b[i ? "lineTo" : "moveTo"]((180 + x) * 4, (90 - y) * 4),
      );
      b.closePath();
    }
    b.fill("evenodd");
  }
  const p = b.getImageData(0, 0, 1440, 720).data,
    points = [];
  for (let j = 1; j < 180; j++) {
    const a = (j * pi) / 180,
      n = Math.round(360 * s(a));
    for (let i = 0; i < n; i++) {
      let l = (i * 2 * pi) / n - pi;
      if (p[(j * 4 * 1440 + Math.floor((i * 1440) / n)) * 4 + 3] > 100)
        points.push([s(a) * s(l), -c(a), s(a) * c(l)]);
    }
  }
  return points;
}
export default function Globe() {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current,
      g = el.getContext("2d"),
      pts = earth(),
      reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let spin = -0.55,
      drag = null,
      id,
      last = 0,
      active = true,
      t = 0;
    const stars = Array.from({ length: 480 }, () => [
      Math.random() * 800 - 400,
      Math.random() * 700 - 350,
      Math.random() * 1.5,
    ]);
    function draw(now) {
      if (!active) return;
      if (!reduced) id = requestAnimationFrame(draw);
      if (now - last < 40 && now) return;
      if (!drag && !reduced) {
        let dt = Math.min(60, now - last);
        spin += dt * 0.000045;
        t += dt * 0.00017;
      }
      last = now;
      g.setTransform(2, 0, 0, 2, 800, 700);
      g.clearRect(-400, -350, 800, 700);
      for (let [x, y, w] of stars) {
        g.fillStyle = "#cedfff85";
        g.fillRect(x, y, w, w);
      }
      function orbit(k, front) {
        g.save();
        g.rotate([-0.42, 0.92, -1.15][k]);
        const a = [369, 315, 297][k],
          b = [102, 132, 175][k];
        g.beginPath();
        g.ellipse(0, 0, a, b, 0, front ? 0 : pi, front ? pi : 2 * pi);
        g.strokeStyle = k === 0 ? "#ff884ada" : "#b2c5dd70";
        g.lineWidth = k ? 1 : 1.55;
        g.stroke();
        let v = (t * (1 + k * 0.5) + [0.52, 1.95, 3.6][k]) % (2 * pi);
        if (v < pi === front) {
          g.translate(a * c(v), b * s(v));
          g.fillStyle = "#ff7437";
          g.shadowColor = "#ff6822";
          g.shadowBlur = 25;
          g.beginPath();
          g.arc(0, 0, 6, 0, 7);
          g.fill();
          g.strokeStyle = "#ff8b5199";
          g.beginPath();
          g.arc(0, 0, 12, 0, 7);
          g.stroke();
        }
        g.restore();
      }
      for (let k = 0; k < 3; k++) orbit(k, false);
      g.save();
      g.rotate(-0.19);
      const R = 239;
      const grad = g.createRadialGradient(-110, -140, 0, 0, 0, R);
      grad.addColorStop(0, "#293544");
      grad.addColorStop(0.83, "#0b111a");
      grad.addColorStop(0.98, "#142131");
      grad.addColorStop(1, "#3b5064");
      g.beginPath();
      g.arc(0, 0, R, 0, 7);
      g.fillStyle = grad;
      g.shadowColor = "#759ccc60";
      g.shadowBlur = 85;
      g.fill();
      g.shadowBlur = 0;
      g.clip();
      const ca = c(spin),
        sa = s(spin);
      function plot(x, y, z, line) {
        const u = z * 0.93969 - y * 0.34202;
        if (u <= 0) return;
        const v = y * 0.93969 + z * 0.34202;
        if (line) {
          g.lineTo(x * R, v * R);
          return;
        }
        g.globalAlpha = Math.min(1, 0.18 + u * 0.53 - x * 0.39 - v * 0.43);
        const w = 1.3 + u * 1.4;
        g.fillRect(x * R, v * R, w, w);
      }
      g.strokeStyle = "#bed4f52e";
      g.lineWidth = 0.75;
      for (let i = -5; i <= 6; i++) {
        const a = (i * pi) / 12;
        g.beginPath();
        for (let j = -180; j <= 180; j++) {
          let f = (j * pi) / 180;
          plot(c(a) * s(f), s(a), c(a) * c(f), true);
        }
        g.stroke();
        g.beginPath();
        for (let j = -90; j <= 90; j++) {
          let f = (j * pi) / 180;
          plot(s(a) * c(f), s(f), c(a) * c(f), true);
        }
        g.stroke();
      }
      g.fillStyle = "#e1eafa";
      for (let [x, y, z] of pts) plot(x * ca + z * sa, y, z * ca - x * sa);
      g.restore();
      for (let k = 0; k < 3; k++) orbit(k, true);
    }
    const obs = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      cancelAnimationFrame(id);
      draw(0);
    });
    obs.observe(el);
    el.onpointerdown = (e) => {
      drag = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = (e) => {
      if (drag != null) {
        spin += (e.clientX - drag) * 0.009;
        drag = e.clientX;
        if (reduced) draw(0);
      }
    };
    el.onlostpointercapture = () => (drag = null);
    el.onkeydown = (e) => {
      if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
        spin += e.key === "ArrowRight" ? 0.25 : -0.25;
        draw(0);
        if (!reduced) cancelAnimationFrame(id);
      }
    };
    return () => {
      obs.disconnect();
      cancelAnimationFrame(id);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      width="1600"
      height="1400"
      tabIndex="0"
      aria-label="Rotating globe with satellite orbits. Drag or use left and right keys to rotate."
    />
  );
}
