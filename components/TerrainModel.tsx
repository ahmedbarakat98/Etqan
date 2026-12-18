"use client";

import { useEffect, useRef } from "react";
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  Line,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
  WireframeGeometry,
} from "three";

const SIZE = 4;
const PEAK = 0.55;
// Hypsometric tint: elevation bands from low ground to peaks, like a GIS DEM.
const BANDS = ["#0b3a5c", "#13608f", "#1694cc", "#2dd4bf", "#a3e635", "#fbbf24"].map(
  (hex) => new Color(hex),
);
const PINS = [
  { x: -1.1, z: -0.6, color: "#fb7185" },
  { x: 0.9, z: -1.0, color: "#a78bfa" },
  { x: 0.4, z: 1.1, color: "#38bdf8" },
];

// Smooth hills from a few overlapping waves, faded to sea level at the tile's edges.
const elevation = (x: number, z: number) => {
  const hills =
    0.55 * Math.sin(x * 1.1 + 0.5) * Math.cos(z * 0.9) +
    0.3 * Math.sin(x * 2.3 + z * 1.7) +
    0.15 * Math.cos(x * 4.1 - z * 3.3);
  const edge = Math.min(1, (SIZE / 2 - Math.max(Math.abs(x), Math.abs(z))) * 1.5);
  return Math.max(hills, -0.2) * edge * PEAK;
};

const terrainGeometry = (segments: number) => {
  const geometry = new PlaneGeometry(SIZE, SIZE, segments, segments).rotateX(-Math.PI / 2);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    position.setY(i, elevation(position.getX(i), position.getZ(i)));
  }
  return geometry;
};

export default function TerrainModel({ active = true }: { active?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const syncLoopRef = useRef(() => {});

  useEffect(() => {
    activeRef.current = active;
    syncLoopRef.current();
  }, [active]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return; // No WebGL: the text beside it stands on its own.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const canvas = renderer.domElement;
    canvas.className = "absolute inset-0 cursor-grab active:cursor-grabbing";
    canvas.style.touchAction = "pan-y";
    container.append(canvas);

    const scene = new Scene();
    const camera = new PerspectiveCamera(35, 1, 0.1, 30);
    camera.position.set(0, 3.4, 5.2);
    camera.lookAt(0, -0.1, 0);
    const model = new Group();
    scene.add(model);

    const surface = terrainGeometry(90);
    const position = surface.attributes.position;
    const colors: number[] = [];
    for (let i = 0; i < position.count; i++) {
      const level = (position.getY(i) / PEAK + 0.2) / 1.2; // roughly 0 at sea level, 1 at the peaks
      const band = BANDS[Math.min(BANDS.length - 1, Math.max(0, Math.floor(level * BANDS.length)))];
      colors.push(band.r, band.g, band.b);
    }
    surface.setAttribute("color", new Float32BufferAttribute(colors, 3));
    model.add(new Mesh(surface, new MeshBasicMaterial({ vertexColors: true })));

    const mesh = terrainGeometry(28);
    mesh.translate(0, 0.004, 0);
    model.add(
      new LineSegments(
        new WireframeGeometry(mesh),
        new LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.12 }),
      ),
    );
    mesh.dispose();

    const pinHead = new SphereGeometry(0.06, 16, 16);
    PINS.forEach(({ x, z, color }) => {
      const ground = elevation(x, z);
      const material = new LineBasicMaterial({ color });
      model.add(
        new Line(
          new BufferGeometry().setFromPoints([new Vector3(x, ground, z), new Vector3(x, ground + 0.7, z)]),
          material,
        ),
      );
      const head = new Mesh(pinHead, new MeshBasicMaterial({ color }));
      head.position.set(x, ground + 0.7, z);
      model.add(head);
    });

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0.6;
    let lastTime = 0;
    let dragX: number | null = null;

    const draw = () => {
      model.rotation.y = angle;
      renderer.render(scene, camera);
    };
    const tick = (time: number) => {
      // Capped so the model does not jump after the loop was paused.
      if (dragX === null) angle += Math.min((time - lastTime) / 1000, 0.1) * 0.25;
      lastTime = time;
      draw();
    };

    const onPointerDown = (event: PointerEvent) => {
      dragX = event.clientX;
      canvas.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (dragX === null) return;
      angle += (event.clientX - dragX) * 0.01;
      dragX = event.clientX;
      if (reducedMotion) draw();
    };
    const onPointerEnd = () => {
      dragX = null;
    };
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerEnd);
    canvas.addEventListener("pointercancel", onPointerEnd);

    const resizeObserver = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = container;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      draw();
    });
    resizeObserver.observe(container);

    // Stop drawing while the model is scrolled out of view.
    let onScreen = false;
    syncLoopRef.current = () =>
      renderer.setAnimationLoop(onScreen && activeRef.current && !reducedMotion ? tick : null);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncLoopRef.current();
    });
    visibilityObserver.observe(container);

    return () => {
      syncLoopRef.current = () => {};
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      renderer.setAnimationLoop(null);
      scene.traverse((object) => {
        if (object instanceof Mesh || object instanceof Line) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="3D terrain model with elevation colours and data points"
      className="relative h-full w-full select-none"
    />
  );
}
