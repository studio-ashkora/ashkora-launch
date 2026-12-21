"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * A slow, fine, dark flowing noise with a faint grid that leans toward the pointer. ogl is imported only when
 * this mounts. It pauses off-screen and when the tab is hidden, caps devicePixelRatio at 1.5, and drops to 30 fps
 * when the measured frame time says the machine is weak. The CSS layer under the canvas is the finished fallback.
 * Reduced motion draws one still frame.
 */
export function ShaderField() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const reduced = !!useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let cancelled = false;
    let raf = 0;
    let cleanup = () => {};

    (async () => {
      let ogl: typeof import("ogl");
      try {
        ogl = await import("ogl");
      } catch {
        return;
      }
      if (cancelled) return;
      let renderer: InstanceType<typeof ogl.Renderer>;
      try {
        renderer = new ogl.Renderer({ alpha: false, antialias: false, dpr: Math.min(window.devicePixelRatio || 1, 1.5), powerPreference: "low-power" });
      } catch {
        return;
      }
      const gl = renderer.gl;
      if (!gl || gl.isContextLost()) return;
      const canvas = gl.canvas as HTMLCanvasElement;
      canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity 600ms ease-out";
      canvas.setAttribute("aria-hidden", "true");
      wrap.appendChild(canvas);

      const geometry = new ogl.Triangle(gl);
      const program = new ogl.Program(gl, {
        vertex: /* glsl */ `
          attribute vec2 position;
          varying vec2 vUv;
          void main() { vUv = position * 0.5 + 0.5; gl_Position = vec4(position, 0.0, 1.0); }
        `,
        fragment: /* glsl */ `
          precision mediump float;
          varying vec2 vUv;
          uniform float uTime;
          uniform vec2 uRes;
          uniform vec2 uPointer;
          uniform float uStrength;

          vec2 hash(vec2 p) {
            p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
            return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
          }
          float noise(vec2 p) {
            vec2 i = floor(p); vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(mix(dot(hash(i), f), dot(hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
                       mix(dot(hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)), dot(hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x), u.y);
          }
          float fbm(vec2 p) {
            float v = 0.0; float a = 0.5;
            for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.02 + vec2(5.2, 1.3); a *= 0.5; }
            return v;
          }
          void main() {
            vec2 uv = vUv;
            float aspect = uRes.x / uRes.y;
            vec2 p = vec2(uv.x * aspect, uv.y);
            vec2 ptr = vec2(uPointer.x * aspect, uPointer.y);
            float d = distance(p, ptr);
            float lean = exp(-d * 3.2) * uStrength;
            vec2 q = p * 2.4 + vec2(uTime * 0.018, -uTime * 0.012);
            q += (ptr - p) * lean * 0.55;
            float n = fbm(q + fbm(q * 0.8 + uTime * 0.02));
            float field = smoothstep(-0.25, 0.55, n);
            // faint grid, 56px cells, warped by the same field
            vec2 g = (p + vec2(n * 0.012, n * 0.012)) * uRes.y / 56.0;
            vec2 gl2 = abs(fract(g - 0.5) - 0.5) / fwidth(g);
            float line = 1.0 - min(min(gl2.x, gl2.y), 1.0);
            float gridMask = smoothstep(0.1, 0.9, field) * 0.55 + lean * 0.9;
            vec3 base = vec3(0.039, 0.043, 0.051);
            vec3 ice = vec3(0.24, 0.42, 0.47);
            vec3 signal = vec3(0.55, 0.68, 0.20);
            float ridge = 1.0 - abs(n * 2.2);
            ridge = pow(clamp(ridge, 0.0, 1.0), 6.0);
            vec3 col = base + ice * field * 0.22 + ice * ridge * 0.10 + signal * pow(field, 4.0) * 0.10;
            col += vec3(0.62, 0.66, 0.70) * line * gridMask * 0.10;
            col += vec3(0.78, 0.95, 0.29) * line * lean * 0.10;
            // calm the field behind the headline (top left) and fade it out toward the bottom edge
            float calm = smoothstep(0.0, 0.9, distance(uv, vec2(0.0, 1.0)));
            float fadeY = smoothstep(0.0, 0.35, uv.y);
            col = mix(base, col, fadeY * mix(0.45, 1.0, calm));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
        uniforms: { uTime: { value: 0 }, uRes: { value: [1, 1] }, uPointer: { value: [0.7, 0.55] }, uStrength: { value: 0 } },
      });
      // fwidth needs the derivatives extension on WebGL1
      gl.getExtension("OES_standard_derivatives");
      const mesh = new ogl.Mesh(gl, { geometry, program });

      const resize = () => {
        const w = wrap.clientWidth || 1;
        const h = wrap.clientHeight || 1;
        renderer.setSize(w, h);
        program.uniforms.uRes.value = [w, h];
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(wrap);

      const target = { x: 0.7, y: 0.55, s: 0 };
      const cur = { x: 0.7, y: 0.55, s: 0 };
      const onMove = (e: PointerEvent) => {
        const r = wrap.getBoundingClientRect();
        target.x = (e.clientX - r.left) / r.width;
        target.y = 1 - (e.clientY - r.top) / r.height;
        target.s = 1;
      };
      const onLeave = () => (target.s = 0);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
      io.observe(wrap);

      let last = 0;
      let t = 0;
      let slow = 0;
      let fast = 0;
      let minInterval = 0;
      const frames: number[] = [];
      (window as unknown as { __shader?: unknown }).__shader = { frames, get capped() { return minInterval > 0; }, dpr: renderer.dpr };

      const draw = (now: number) => {
        raf = requestAnimationFrame(draw);
        if (!visible || document.hidden) {
          last = now;
          return;
        }
        const dt = now - last;
        if (minInterval && dt < minInterval - 2) return;
        last = now;
        if (dt > 0 && dt < 250) {
          if (frames.length < 600) frames.push(dt);
          // a machine that cannot hold ~45 fps for a second gets 30 fps
          if (!minInterval) {
            if (dt > 24) slow++;
            else fast++;
            if (slow + fast >= 90) {
              if (slow > fast * 0.6) minInterval = 33;
              slow = fast = 0;
            }
          }
          t += Math.min(dt, 64) / 1000;
        }
        cur.x += (target.x - cur.x) * 0.06;
        cur.y += (target.y - cur.y) * 0.06;
        cur.s += (target.s - cur.s) * 0.05;
        program.uniforms.uTime.value = t;
        program.uniforms.uPointer.value = [cur.x, cur.y];
        program.uniforms.uStrength.value = cur.s;
        renderer.render({ scene: mesh });
      };

      if (reduced) {
        program.uniforms.uTime.value = 7.5;
        renderer.render({ scene: mesh });
      } else {
        raf = requestAnimationFrame(draw);
      }
      requestAnimationFrame(() => {
        canvas.style.opacity = "1";
        setLive(true);
      });

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
        canvas.remove();
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [reduced]);

  return <div ref={wrapRef} aria-hidden="true" data-live={live ? "true" : "false"} className="shader-field absolute inset-0" />;
}
