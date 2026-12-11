"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const vertexShader = `
attribute vec2 aPosition;

void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const fragmentShader = `
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform float uMotion;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);

  return mix(
    mix(
      mix(hash(i), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
      mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x),
      f.y
    ),
    mix(
      mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
      mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;

  for (int i = 0; i < 4; i++) {
    value += noise(p) * amplitude;
    p *= 2.03;
    amplitude *= 0.5;
  }

  return value;
}

void main() {
  vec2 screenUv = gl_FragCoord.xy / uResolution;
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  uv.x -= 0.29;

  float time = uTime * uMotion;
  vec3 color = vec3(0.025, 0.035, 0.055);

  float stars = hash(vec3(floor(uv * 190.0), 4.0));
  float starField = smoothstep(0.996, 1.0, stars);
  color += vec3(0.32, 0.43, 0.58) * starField * (0.45 + 0.55 * sin(time * 1.4 + stars * 30.0));

  vec2 orbitPoint = vec2(uv.x, uv.y * 2.12);
  float orbitRadius = length(orbitPoint);
  float orbitLine = 1.0 - smoothstep(0.008, 0.026, abs(orbitRadius - 1.28));
  float orbitGlow = 1.0 - smoothstep(0.025, 0.18, abs(orbitRadius - 1.28));
  vec2 secondaryOrbitPoint = vec2(uv.x * 0.82 + uv.y * 0.42, uv.y * 1.72 - uv.x * 0.18);
  float secondaryOrbitRadius = length(secondaryOrbitPoint);
  float secondaryOrbit = 1.0 - smoothstep(0.006, 0.018, abs(secondaryOrbitRadius - 1.12));
  float secondaryGlow = 1.0 - smoothstep(0.018, 0.12, abs(secondaryOrbitRadius - 1.12));
  float orbitPulse = 0.72 + 0.28 * sin(time * 0.7 + uv.x * 4.0);
  color += vec3(0.72, 0.36, 0.10) * (orbitLine * 0.48 + orbitGlow * 0.10);
  color += vec3(0.18, 0.42, 0.58) * (secondaryOrbit * 0.28 + secondaryGlow * 0.07) * orbitPulse;

  vec3 ro = vec3(0.0, 0.0, 3.15);
  vec3 rd = normalize(vec3(uv, -1.95));
  float b = dot(ro, rd);
  float c = dot(ro, ro) - 0.78 * 0.78;
  float h = b * b - c;

  if (h > 0.0) {
    float t = -b - sqrt(h);
    vec3 pos = ro + rd * t;
    vec3 normal = normalize(pos);
    float longitude = atan(normal.z, normal.x);
    float latitude = asin(normal.y);

    float pointerTurn = uPointer.x * 0.22;
    vec3 surface = vec3(
      cos(longitude + time * 0.11 + pointerTurn) * cos(latitude),
      sin(latitude + uPointer.y * 0.12),
      sin(longitude + time * 0.11 + pointerTurn) * cos(latitude)
    );

    float clouds = fbm(surface * 5.8 + vec3(0.0, time * 0.025, 0.0));
    float ridges = fbm(surface * 13.0 + vec3(time * 0.018, 0.0, 0.0));
    float bands = sin(latitude * 24.0 + clouds * 8.0 + ridges * 4.0);
    float land = smoothstep(0.42, 0.72, clouds + bands * 0.055);

    vec3 deep = vec3(0.025, 0.09, 0.15);
    vec3 ocean = vec3(0.035, 0.20, 0.29);
    vec3 amber = vec3(0.82, 0.39, 0.12);
    vec3 base = mix(deep, ocean, smoothstep(0.25, 0.78, clouds));
    base = mix(base, amber, land * 0.46);

    vec3 lightDirection = normalize(vec3(-0.72, 0.48, 0.82));
    float diffuse = max(dot(normal, lightDirection), 0.0);
    vec3 viewDirection = normalize(-rd);
    vec3 halfVector = normalize(lightDirection + viewDirection);
    float specular = pow(max(dot(normal, halfVector), 0.0), 48.0);
    float broadSpecular = pow(max(dot(normal, halfVector), 0.0), 9.0);
    float rim = pow(1.0 - max(dot(normal, viewDirection), 0.0), 3.0);
    float terminator = smoothstep(-0.35, 0.72, dot(normal, lightDirection));
    float cloudDetail = smoothstep(0.38, 0.76, clouds + ridges * 0.12);

    color = base * (0.13 + diffuse * 0.82) * terminator;
    color += vec3(0.42, 0.68, 0.82) * specular * 0.72;
    color += vec3(0.10, 0.28, 0.38) * broadSpecular * 0.12;
    color += vec3(0.05, 0.38, 0.55) * rim * 0.48;
    color += vec3(0.95, 0.42, 0.12) * pow(rim, 5.0) * 0.38;
    color += vec3(0.18, 0.34, 0.42) * cloudDetail * diffuse * 0.18;
    color += vec3(0.06, 0.15, 0.20) * ridges * 0.16;
  } else {
    float atmosphere = exp(-abs(orbitRadius - 0.84) * 5.0);
    color += vec3(0.03, 0.20, 0.29) * atmosphere * 0.13;
  }

  float vignette = 1.0 - smoothstep(0.18, 1.65, length((screenUv - 0.5) * vec2(1.0, 0.78)));
  color *= 0.52 + vignette * 0.48;

  gl_FragColor = vec4(color, 1.0);
}
`;

function createShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }

  return shader;
}

function createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const vertex = createShader(gl, gl.VERTEX_SHADER, vertexShader);
  const fragment = createShader(gl, gl.FRAGMENT_SHADER, fragmentShader);

  if (!vertex || !fragment) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    return null;
  }

  const program = gl.createProgram();
  if (!program) return null;

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  return program;
}

export function SpatialHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });

    if (!gl) {
      canvas.dataset.fallback = "true";
      return;
    }

    const program = createProgram(gl);
    if (!program) {
      canvas.dataset.fallback = "true";
      return;
    }

    const buffer = gl.createBuffer();
    if (!buffer) {
      gl.deleteProgram(program);
      canvas.dataset.fallback = "true";
      return;
    }

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const position = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const resolution = gl.getUniformLocation(program, "uResolution");
    const time = gl.getUniformLocation(program, "uTime");
    const pointer = gl.getUniformLocation(program, "uPointer");
    const motion = gl.getUniformLocation(program, "uMotion");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerPosition = { x: 0, y: 0 };
    const pointerTarget = { x: 0, y: 0 };
    let animationFrame = 0;
    let startTime = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(rect.width * ratio));
      const height = Math.max(1, Math.round(rect.height * ratio));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }

      draw(performance.now());
    };

    const draw = (now: number) => {
      if (!visible) return;
      if (!startTime) startTime = now;

      gl.useProgram(program);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(time, (now - startTime) / 1000);
      pointerPosition.x += (pointerTarget.x - pointerPosition.x) * 0.045;
      pointerPosition.y += (pointerTarget.y - pointerPosition.y) * 0.045;
      gl.uniform2f(pointer, pointerPosition.x, pointerPosition.y);
      gl.uniform1f(motion, reducedMotion.matches ? 0.0 : 1.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion.matches && animationFrame === 0) {
        animationFrame = window.requestAnimationFrame((nextTime) => {
          animationFrame = 0;
          draw(nextTime);
        });
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerTarget.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerTarget.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handleVisibility = () => {
      visible = document.visibilityState === "visible";
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      if (visible) draw(performance.now());
    };

    const handleMotionChange = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      draw(performance.now());
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotion.addEventListener("change", handleMotionChange);

    resize();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotion.removeEventListener("change", handleMotionChange);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <section className="spatial-hero relative isolate flex min-h-[620px] items-center overflow-hidden border-b border-white/8 px-5 py-20 sm:px-8 lg:min-h-[680px] lg:px-12">
      <canvas
        ref={canvasRef}
        className="spatial-hero__canvas"
        aria-hidden="true"
      />
      <div className="spatial-hero__grid" aria-hidden="true" />

      <div className="spatial-hero__orbit-label spatial-hero__orbit-label--models" aria-hidden="true">
        <span className="spatial-hero__status-dot" />
        MODEL HUB <span>08 / NODES</span>
      </div>
      <div className="spatial-hero__orbit-label spatial-hero__orbit-label--memory" aria-hidden="true">
        MEMORY CORE <span>SYNC READY</span>
      </div>
      <div className="spatial-hero__orbit-label spatial-hero__orbit-label--studio" aria-hidden="true">
        VIDEO STUDIO <span>CREATIVE</span>
      </div>
      <div className="spatial-hero__orbit-label spatial-hero__orbit-label--skills" aria-hidden="true">
        SKILLS <span>EXTENSIONS</span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1500px]">
        <div className="max-w-[600px]">
          <p className="mono mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-amber-400">
            <span className="h-px w-8 bg-amber-400/70" />
            Neural intelligence / 001
          </p>
          <h1 className="max-w-[650px] text-balance text-[clamp(3.2rem,8vw,7.4rem)] font-semibold leading-[0.88] tracking-[-0.075em] text-zinc-50">
            CORTEX
            <span className="mt-2 block text-amber-400">STUDIO</span>
          </h1>
          <p className="mt-8 max-w-[440px] text-pretty text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
            Un universo de inteligencia. Una sola plataforma.
          </p>
          <p className="mt-3 max-w-[430px] text-sm leading-6 text-zinc-500">
            Conecta modelos, crea experiencias, automatiza procesos y transforma tus ideas en resultados desde un único entorno inteligente.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/cerebro" className="cortex-button cortex-button--primary min-h-12 px-5">
              Explorar Cortex
              <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/chat" className="cortex-button cortex-button--secondary min-h-12 px-5">
              Entrar al sistema
            </Link>
          </div>
        </div>

        <div className="mono mt-16 flex max-w-[560px] items-center justify-between border-t border-white/10 pt-4 text-[9px] uppercase tracking-[0.16em] text-zinc-600 sm:mt-20">
          <span>CORE SYSTEM / ONLINE</span>
          <span>SCROLL TO EXPLORE ↓</span>
          <span className="hidden sm:inline">CS—001</span>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-8 hidden text-right lg:block" aria-hidden="true">
        <p className="mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">Atmospheric engine</p>
        <p className="mono mt-1 text-[10px] text-amber-400/70">WEBGL / SPHERE FIELD</p>
      </div>
    </section>
  );
}
