"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { OrderStepItem } from "@/data/catalog";

interface SteelAssembly3DProps {
  focusPart: OrderStepItem["focusPart"];
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

const PART_KEYS: OrderStepItem["focusPart"][] = [
  "wf",
  "rebar",
  "pipe",
  "wiremesh",
];

// Rest positions vs exploded focus offsets for scroll-scrubbed 3D choreography
const PART_REST: Record<
  OrderStepItem["focusPart"],
  { pos: [number, number, number]; explode: [number, number, number]; rot: [number, number, number] }
> = {
  wf: {
    pos: [-0.2, 0.45, 0.42],
    explode: [-0.35, 0.42, 0.85],
    rot: [0.16, -0.22, 0.1],
  },
  rebar: {
    pos: [1.42, -0.1, -0.28],
    explode: [0.65, 0.18, 0.92],
    rot: [0.3, 0.14, -0.4],
  },
  pipe: {
    pos: [-0.95, -1.15, 0.68],
    explode: [-0.45, -0.45, 0.88],
    rot: [0.14, 0.42, -0.12],
  },
  wiremesh: {
    pos: [-0.32, 0.15, -1.42],
    explode: [0.1, 0.25, 0.95],
    rot: [-0.08, 0.2, 0.05],
  },
};

/**
 * Interactive scroll-scrubbed 3D structural steel profile cluster:
 * Continuously orbits, breathes camera depth, and explodes/spotlights each steel
 * component (WF, Rebar, Pipe/Hollow/UNP, Wiremesh) directly in sync with scroll progress.
 */
export function SteelAssembly3D({
  focusPart,
  scrollProgressRef,
  reducedMotion,
}: SteelAssembly3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const focusRef = useRef<OrderStepItem["focusPart"]>(focusPart);

  useEffect(() => {
    focusRef.current = focusPart;
  }, [focusPart]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
    camera.position.set(0, 0.35, 8.9);
    camera.lookAt(0, 0, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const darkSteelMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#2b3833"),
      roughness: 0.38,
      metalness: 0.56,
    });
    const galvSteelMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#aebcb6"),
      roughness: 0.28,
      metalness: 0.66,
    });
    const rebarSteelMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#4e5c56"),
      roughness: 0.44,
      metalness: 0.52,
    });
    const wiremeshMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#6e7e77"),
      roughness: 0.38,
      metalness: 0.58,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#df551d"),
      roughness: 0.36,
      metalness: 0.32,
    });
    const boltMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#edf3f0"),
      roughness: 0.22,
      metalness: 0.72,
    });

    const root = new THREE.Group();
    scene.add(root);

    const partGroups: Record<OrderStepItem["focusPart"], THREE.Group> = {
      wf: new THREE.Group(),
      rebar: new THREE.Group(),
      pipe: new THREE.Group(),
      wiremesh: new THREE.Group(),
    };

    const addBox = (
      parent: THREE.Group,
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material
    ) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    };

    // 1. WF I-Beam section with stiffeners & bolted burnt-orange end plate
    const wfGroup = partGroups.wf;
    const wfLength = 4.25;
    addBox(wfGroup, wfLength, 0.14, 1.1, 0, 0.56, 0, darkSteelMat);
    addBox(wfGroup, wfLength, 0.14, 1.1, 0, -0.56, 0, darkSteelMat);
    addBox(wfGroup, wfLength, 1.0, 0.12, 0, 0, 0, darkSteelMat);
    [-1.25, 0, 1.25].forEach((sx) => {
      addBox(wfGroup, 0.08, 0.98, 0.96, sx, 0, 0, galvSteelMat);
    });
    addBox(wfGroup, 0.15, 1.4, 1.26, wfLength * 0.5 + 0.07, 0, 0, accentMat);
    [
      [0.36, 0.36],
      [-0.36, 0.36],
      [0.36, -0.36],
      [-0.36, -0.36],
    ].forEach(([by, bz]) => {
      const nut = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.068, 0.14, 6),
        boltMat
      );
      nut.rotation.z = Math.PI / 2;
      nut.position.set(wfLength * 0.5 + 0.19, by, bz);
      wfGroup.add(nut);
    });
    wfGroup.position.set(...PART_REST.wf.pos);
    wfGroup.rotation.set(...PART_REST.wf.rot);
    root.add(wfGroup);

    // 2. Ribbed Rebar Bundle (3 deformed bars + orange tie collar)
    const rebarGroup = partGroups.rebar;
    [
      [0, 0],
      [0.24, 0.14],
      [-0.2, 0.18],
    ].forEach(([ox, oz]) => {
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.092, 0.092, 4.15, 14),
        rebarSteelMat
      );
      rod.position.set(ox, 0, oz);
      rebarGroup.add(rod);

      for (let r = -8; r <= 8; r++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.094, 0.018, 6, 12),
          rebarSteelMat
        );
        ring.rotation.x = Math.PI / 2 + 0.18;
        ring.position.set(ox, r * 0.22, oz);
        rebarGroup.add(ring);
      }
    });
    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.03, 8, 24),
      accentMat
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0.02, 0.42, 0.1);
    rebarGroup.add(collar);
    rebarGroup.position.set(...PART_REST.rebar.pos);
    rebarGroup.rotation.set(...PART_REST.rebar.rot);
    root.add(rebarGroup);

    // 3. Galvanized Pipe + Rectangular Hollow Tube + UNP Channel
    const pipeGroup = partGroups.pipe;
    const pipeOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 3.35, 20),
      galvSteelMat
    );
    pipeOuter.rotation.z = Math.PI / 2;
    pipeOuter.position.set(0, 0.22, 0);
    pipeGroup.add(pipeOuter);

    const pipeBore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.21, 3.39, 16),
      darkSteelMat
    );
    pipeBore.rotation.z = Math.PI / 2;
    pipeBore.position.set(0, 0.22, 0);
    pipeGroup.add(pipeBore);

    addBox(pipeGroup, 3.15, 0.42, 0.28, -0.15, -0.34, 0.35, galvSteelMat);
    addBox(pipeGroup, 3.19, 0.32, 0.18, -0.15, -0.34, 0.35, darkSteelMat);

    addBox(pipeGroup, 2.95, 0.08, 0.46, 0.2, -0.62, -0.35, darkSteelMat);
    addBox(pipeGroup, 2.95, 0.34, 0.08, 0.2, -0.45, -0.54, darkSteelMat);
    addBox(pipeGroup, 2.95, 0.34, 0.08, 0.2, -0.45, -0.16, darkSteelMat);

    pipeGroup.position.set(...PART_REST.pipe.pos);
    pipeGroup.rotation.set(...PART_REST.pipe.rot);
    root.add(pipeGroup);

    // 4. Welded Wiremesh Grid Mat
    const meshGroup = partGroups.wiremesh;
    const gridCount = 7;
    const span = 3.15;
    const step = span / (gridCount - 1);
    for (let i = 0; i < gridCount; i++) {
      const offset = -span * 0.5 + i * step;
      const vWire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.028, span, 8),
        wiremeshMat
      );
      vWire.position.set(offset, 0, 0);
      meshGroup.add(vWire);

      const hWire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.028, span, 8),
        wiremeshMat
      );
      hWire.rotation.z = Math.PI / 2;
      hWire.position.set(0, offset, 0.045);
      meshGroup.add(hWire);
    }
    meshGroup.position.set(...PART_REST.wiremesh.pos);
    meshGroup.rotation.set(...PART_REST.wiremesh.rot);
    root.add(meshGroup);

    // Studio blueprint lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0x3b4842, 1.7);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff7ee, 2.4);
    key.position.set(6, 8, 9);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xc2d8d0, 1.4);
    fill.position.set(-7, -2, 6);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xf07a42, 1.15);
    rim.position.set(2, -6, -6);
    scene.add(rim);

    let baseZ = 8.8;
    const updateSize = () => {
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;
      camera.aspect = w / Math.max(h, 1);
      baseZ = camera.aspect < 0.9 ? 10.6 : 8.7;
      camera.position.z = baseZ;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let isVisible = true;
    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    visObserver.observe(container);

    let smoothP = scrollProgressRef.current;
    let rafId = 0;

    const renderFrame = () => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      const targetP = scrollProgressRef.current;
      smoothP += (targetP - smoothP) * 0.12;

      // Scroll-driven 360-degree kinetic orbit (no autonomous idle loop -> R-39 clean)
      const scrollOrbitY = smoothP * Math.PI * 1.95 + 0.32;
      const scrollTiltX = 0.22 + Math.sin(smoothP * Math.PI * 2) * 0.22;

      root.rotation.y = scrollOrbitY;
      root.rotation.x = scrollTiltX;
      root.rotation.z = Math.sin(smoothP * Math.PI) * 0.1;

      // Dynamic camera depth pulse across steps
      camera.position.z = baseZ - Math.sin(smoothP * Math.PI) * 0.85;
      camera.position.y = 0.35 - Math.sin(smoothP * Math.PI * 2) * 0.22;
      camera.lookAt(0, 0, 0);

      // Exploded spotlight motion on the active step's steel profile
      const activeKey = focusRef.current;
      PART_KEYS.forEach((k) => {
        const g = partGroups[k];
        const cfg = PART_REST[k];
        const isFocused = k === activeKey;
        const factor = isFocused ? 1 : 0;

        const tx = cfg.pos[0] + cfg.explode[0] * factor;
        const ty = cfg.pos[1] + cfg.explode[1] * factor;
        const tz = cfg.pos[2] + cfg.explode[2] * factor;

        g.position.x += (tx - g.position.x) * 0.1;
        g.position.y += (ty - g.position.y) * 0.1;
        g.position.z += (tz - g.position.z) * 0.1;

        const targetScale = isFocused ? 1.12 : 0.92;
        g.scale.x += (targetScale - g.scale.x) * 0.1;
        g.scale.y += (targetScale - g.scale.y) * 0.1;
        g.scale.z += (targetScale - g.scale.z) * 0.1;
      });

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      root.rotation.y = 0.42;
      root.rotation.x = 0.22;
      renderer.render(scene, camera);
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visObserver.disconnect();
      root.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });
      darkSteelMat.dispose();
      galvSteelMat.dispose();
      rebarSteelMat.dispose();
      wiremeshMat.dispose();
      accentMat.dispose();
      boltMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, scrollProgressRef]);

  return <div ref={containerRef} aria-hidden="true" className="h-full w-full" />;
}
