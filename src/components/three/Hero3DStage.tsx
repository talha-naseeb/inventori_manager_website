"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { Monitor, Smartphone, RotateCcw } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

type ScreenKey = "pos" | "dashboard" | "inventory" | "modes";

const SCREEN_OPTIONS: { key: ScreenKey; label: string; darkSrc: string; lightSrc: string }[] = [
  { key: "pos", label: "POS Till", darkSrc: "/screenshots/pos-dark.png", lightSrc: "/screenshots/pos-light.png" },
  { key: "dashboard", label: "Dashboard", darkSrc: "/screenshots/dashboard-dark.png", lightSrc: "/screenshots/dashboard-light.png" },
  { key: "inventory", label: "Inventory", darkSrc: "/screenshots/inventory-dark.png", lightSrc: "/screenshots/inventory-light.png" },
  { key: "modes", label: "12 Modes", darkSrc: "/screenshots/modes-dark.png", lightSrc: "/screenshots/modes-dark.png" },
];

function createRoundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function drawPhoneCompanionTexture(isDark: boolean): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Background
    ctx.fillStyle = isDark ? "#0b1120" : "#f8fafc";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top gradient glow
    const grad = ctx.createLinearGradient(0, 0, 512, 320);
    grad.addColorStop(0, "rgba(37, 99, 235, 0.28)");
    grad.addColorStop(1, "rgba(245, 158, 11, 0.12)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 260);

    // Status bar & header
    ctx.fillStyle = isDark ? "#94a3b8" : "#64748b";
    ctx.font = "600 20px system-ui, -apple-system, sans-serif";
    ctx.fillText("OWNER COMPANION", 36, 72);

    ctx.fillStyle = isDark ? "#ffffff" : "#0f172a";
    ctx.font = "800 34px system-ui, -apple-system, sans-serif";
    ctx.fillText("Store Snapshot", 36, 118);

    // Sync freshness pill
    ctx.fillStyle = isDark ? "rgba(16, 185, 129, 0.16)" : "rgba(16, 185, 129, 0.14)";
    ctx.beginPath();
    ctx.roundRect(36, 144, 290, 42, 21);
    ctx.fill();
    ctx.fillStyle = isDark ? "#34d399" : "#059669";
    ctx.font = "700 18px ui-monospace, monospace";
    ctx.fillText("SYNCED · CLOUD READY", 56, 171);

    // Main card
    ctx.fillStyle = isDark ? "#131c2e" : "#ffffff";
    ctx.beginPath();
    ctx.roundRect(32, 218, 448, 220, 28);
    ctx.fill();
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.09)" : "rgba(15,23,42,0.08)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = isDark ? "#94a3b8" : "#64748b";
    ctx.font = "600 20px system-ui, -apple-system, sans-serif";
    ctx.fillText("Today's Revenue & Margin", 60, 264);
    ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
    ctx.font = "800 48px system-ui, -apple-system, sans-serif";
    ctx.fillText("Live Till Feed", 60, 326);

    // Mini sparkline bars
    const bars = [0.42, 0.65, 0.52, 0.78, 0.61, 0.88, 0.96, 0.84];
    bars.forEach((h, idx) => {
      const bx = 60 + idx * 48;
      const bh = h * 64;
      ctx.fillStyle = idx === 6 ? "#f59e0b" : "#2563eb";
      ctx.beginPath();
      ctx.roundRect(bx, 410 - bh, 30, bh, 8);
      ctx.fill();
    });

    // Two mini cards
    const cards = [
      { title: "Active Shifts", sub: "Register #1 Open", color: "#2563eb", y: 468 },
      { title: "Stock Alerts", sub: "Low SKU & Batch Watch", color: "#f59e0b", y: 618 },
      { title: "Purchase Orders", sub: "Supplier Restock Status", color: "#10b981", y: 768 },
    ];

    cards.forEach((c) => {
      ctx.fillStyle = isDark ? "#131c2e" : "#ffffff";
      ctx.beginPath();
      ctx.roundRect(32, c.y, 448, 124, 24);
      ctx.fill();
      ctx.strokeStyle = isDark ? "rgba(255,255,255,0.09)" : "rgba(15,23,42,0.08)";
      ctx.stroke();

      ctx.fillStyle = c.color;
      ctx.beginPath();
      ctx.roundRect(56, c.y + 34, 14, 56, 7);
      ctx.fill();

      ctx.fillStyle = isDark ? "#ffffff" : "#0f172a";
      ctx.font = "700 24px system-ui, -apple-system, sans-serif";
      ctx.fillText(c.title, 90, c.y + 58);

      ctx.fillStyle = isDark ? "#94a3b8" : "#64748b";
      ctx.font = "500 20px system-ui, -apple-system, sans-serif";
      ctx.fillText(c.sub, 90, c.y + 92);
    });

    // Home bar
    ctx.fillStyle = isDark ? "rgba(255,255,255,0.28)" : "rgba(15,23,42,0.22)";
    ctx.beginPath();
    ctx.roundRect(176, 982, 160, 8, 4);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function Hero3DStage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [activeScreen, setActiveScreen] = useState<ScreenKey>("pos");
  const [webglReady, setWebglReady] = useState(true);
  const [userRotated, setUserRotated] = useState(false);

  const screenMeshRef = useRef<THREE.Mesh | null>(null);
  const phoneScreenMeshRef = useRef<THREE.Mesh | null>(null);
  const chassisMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const resetPoseRef = useRef<(() => void) | null>(null);

  // Swap monitor & phone textures cleanly when theme or activeScreen changes
  useEffect(() => {
    const option = SCREEN_OPTIONS.find((s) => s.key === activeScreen) ?? SCREEN_OPTIONS[0];
    const src = isDark ? option.darkSrc : option.lightSrc;

    if (screenMeshRef.current) {
      const loader = new THREE.TextureLoader();
      loader.load(src, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        const mat = screenMeshRef.current?.material as THREE.MeshBasicMaterial | undefined;
        if (mat) {
          if (mat.map) mat.map.dispose();
          mat.map = tex;
          mat.needsUpdate = true;
        }
      });
    }

    if (phoneScreenMeshRef.current) {
      const phoneTex = drawPhoneCompanionTexture(isDark);
      const mat = phoneScreenMeshRef.current.material as THREE.MeshBasicMaterial;
      if (mat.map) mat.map.dispose();
      mat.map = phoneTex;
      mat.needsUpdate = true;
    }

    if (chassisMatRef.current) {
      chassisMatRef.current.color.set(isDark ? "#181c26" : "#d8dee9");
    }
  }, [activeScreen, isDark]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglReady(false));
      return;
    }

    THREE.ColorManagement.enabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0.25, 0.42, 8.15);
    camera.lookAt(0.15, 0.02, 0);
    renderer.setSize(width, height, false);

    // Studio Lights
    const hemi = new THREE.HemisphereLight(0xffffff, 0x1e293b, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(3.5, 5.5, 6);
    scene.add(keyLight);

    const blueRim = new THREE.PointLight(0x2563eb, 8.5, 16);
    blueRim.position.set(-4.2, 1.8, -1.5);
    scene.add(blueRim);

    const amberRim = new THREE.PointLight(0xf59e0b, 6.2, 16);
    amberRim.position.set(4.5, -0.4, -1.2);
    scene.add(amberRim);

    // Stage Rig Group
    const rig = new THREE.Group();
    scene.add(rig);

    const chassisMat = new THREE.MeshStandardMaterial({
      color: isDark ? "#181c26" : "#d8dee9",
      metalness: 0.72,
      roughness: 0.28,
    });
    chassisMatRef.current = chassisMat;

    const bezelMat = new THREE.MeshStandardMaterial({
      color: "#090b10",
      metalness: 0.3,
      roughness: 0.5,
    });

    // Desktop POS Terminal
    const desktopGroup = new THREE.Group();
    desktopGroup.position.set(-0.56, 0.18, 0);
    desktopGroup.rotation.y = 0.2;
    rig.add(desktopGroup);

    const monitorShape = createRoundedRectShape(4.65, 2.98, 0.14);
    const monitorGeo = new THREE.ExtrudeGeometry(monitorShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
    monitorGeo.center();
    const monitorBody = new THREE.Mesh(monitorGeo, chassisMat);
    desktopGroup.add(monitorBody);

    const bezelGeo = new THREE.PlaneGeometry(4.46, 2.79);
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.z = 0.086;
    desktopGroup.add(bezelMesh);

    const initialScreen = SCREEN_OPTIONS[0];
    const texLoader = new THREE.TextureLoader();
    const initTex = texLoader.load(isDark ? initialScreen.darkSrc : initialScreen.lightSrc, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
    });
    const screenMat = new THREE.MeshBasicMaterial({ map: initTex });
    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.32, 2.7), screenMat);
    screenMesh.position.z = 0.092;
    desktopGroup.add(screenMesh);
    screenMeshRef.current = screenMesh;

    // LED indicator bar under screen
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x2563eb });
    const ledBar = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.024, 0.02), ledMat);
    ledBar.position.set(0, -1.43, 0.088);
    desktopGroup.add(ledBar);

    // Stand neck + base
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.85, 0.12), chassisMat);
    neck.position.set(0, -1.78, -0.14);
    neck.rotation.x = 0.12;
    desktopGroup.add(neck);

    const baseShape = createRoundedRectShape(1.55, 0.92, 0.12);
    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    baseGeo.center();
    const baseMesh = new THREE.Mesh(baseGeo, chassisMat);
    baseMesh.rotation.x = Math.PI / 2;
    baseMesh.position.set(0, -2.18, 0.04);
    desktopGroup.add(baseMesh);

    // Companion Smartphone (foreground right)
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(2.22, -0.58, 0.92);
    phoneGroup.rotation.y = -0.34;
    phoneGroup.rotation.x = -0.06;
    rig.add(phoneGroup);

    const phoneShape = createRoundedRectShape(1.24, 2.48, 0.16);
    const phoneGeo = new THREE.ExtrudeGeometry(phoneShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    phoneGeo.center();
    const phoneBody = new THREE.Mesh(phoneGeo, chassisMat);
    phoneGroup.add(phoneBody);

    const phoneBezel = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 2.34), bezelMat);
    phoneBezel.position.z = 0.066;
    phoneGroup.add(phoneBezel);

    const phoneTex = drawPhoneCompanionTexture(isDark);
    const phoneScreenMat = new THREE.MeshBasicMaterial({ map: phoneTex });
    const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 2.18), phoneScreenMat);
    phoneScreen.position.z = 0.072;
    phoneGroup.add(phoneScreen);
    phoneScreenMeshRef.current = phoneScreen;

    // Subtle studio glow ring under the rig
    const ringGeo = new THREE.RingGeometry(2.3, 2.34, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0.1, -2.22, 0.2);
    rig.add(ring);

    // Pointer & Drag Interaction
    let targetRotY = 0;
    let targetRotX = 0;
    let currentRotY = 0;
    let currentRotX = 0;
    let dragOffsetY = 0;
    let dragOffsetX = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    resetPoseRef.current = () => {
      dragOffsetY = 0;
      dragOffsetX = 0;
      setUserRotated(false);
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (isDragging) {
        const dx = (e.clientX - lastX) * 0.0065;
        const dy = (e.clientY - lastY) * 0.0045;
        dragOffsetY = THREE.MathUtils.clamp(dragOffsetY + dx, -0.65, 0.65);
        dragOffsetX = THREE.MathUtils.clamp(dragOffsetX + dy, -0.32, 0.32);
        lastX = e.clientX;
        lastY = e.clientY;
        setUserRotated(true);
      } else if (!prefersReduced) {
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        targetRotY = nx * 0.14;
        targetRotX = ny * 0.08;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h, false);
        }
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      if (!prefersReduced) {
        desktopGroup.position.y = 0.18 + Math.sin(t * 1.15) * 0.045;
        phoneGroup.position.y = -0.56 + Math.sin(t * 1.45 + 1.1) * 0.055;
        currentRotY += (targetRotY + dragOffsetY - currentRotY) * 0.07;
        currentRotX += (targetRotX + dragOffsetX - currentRotX) * 0.07;
      } else {
        currentRotY = dragOffsetY;
        currentRotX = dragOffsetX;
      }

      rig.rotation.y = currentRotY;
      rig.rotation.x = currentRotX;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);

      monitorGeo.dispose();
      bezelGeo.dispose();
      neck.geometry.dispose();
      baseGeo.dispose();
      phoneGeo.dispose();
      ringGeo.dispose();
      chassisMat.dispose();
      bezelMat.dispose();
      ledMat.dispose();
      ringMat.dispose();
      if (screenMat.map) screenMat.map.dispose();
      screenMat.dispose();
      if (phoneScreenMat.map) phoneScreenMat.map.dispose();
      phoneScreenMat.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentOpt = SCREEN_OPTIONS.find((s) => s.key === activeScreen) ?? SCREEN_OPTIONS[0];
  const fallbackSrc = isDark ? currentOpt.darkSrc : currentOpt.lightSrc;

  return (
    <div className="relative flex flex-col gap-4">
      <div
        ref={containerRef}
        className="relative h-[400px] w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-slate-100 via-white to-blue-50/70 shadow-xl sm:h-[460px] lg:h-[510px] dark:border-white/10 dark:from-[#0f1422] dark:via-[#0b0e17] dark:to-[#111827]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl dark:bg-blue-600/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl dark:bg-amber-500/20"
        />

        {webglReady ? (
          <canvas
            ref={canvasRef}
            role="img"
            aria-label="Interactive 3D render of InventoriMan desktop POS terminal and mobile owner companion app. Drag to rotate."
            className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing touch-pan-y"
          />
        ) : (
          <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
            <Image
              src={fallbackSrc}
              alt={`InventoriMan ${currentOpt.label} screen`}
              width={1440}
              height={900}
              className="max-h-full w-auto rounded-2xl border border-slate-200 shadow-2xl dark:border-white/10"
            />
          </div>
        )}

        <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/85 px-3 py-1.5 text-xs font-medium text-slate-700 backdrop-blur-md dark:border-white/10 dark:bg-black/50 dark:text-slate-200">
          <Monitor size={14} className="text-blue-600 dark:text-blue-400" aria-hidden="true" />
          <span>Desktop POS</span>
          <span className="text-slate-400">+</span>
          <Smartphone size={14} className="text-amber-500" aria-hidden="true" />
          <span>Mobile Companion</span>
        </div>

        {userRotated && (
          <button
            type="button"
            onClick={() => resetPoseRef.current?.()}
            aria-label="Reset 3D camera angle"
            className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md transition-colors hover:bg-white dark:border-white/15 dark:bg-black/60 dark:text-slate-200 dark:hover:bg-black/80 cursor-pointer"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset view
          </button>
        )}
      </div>

      {/* Screen Switcher Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Switch 3D monitor preview screen">
          {SCREEN_OPTIONS.map((opt) => {
            const active = activeScreen === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setActiveScreen(opt.key)}
                className={cn(
                  "rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-[#111318] dark:text-slate-300 dark:hover:bg-white/10",
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Drag model to orbit · Real workspace captures
        </span>
      </div>
    </div>
  );
}
