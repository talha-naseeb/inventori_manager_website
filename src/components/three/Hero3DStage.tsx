"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import {
  Monitor,
  Smartphone,
  Printer,
  RotateCcw,
  Layers,
  Minimize2,
  Combine,
} from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

type ScreenKey = "pos" | "dashboard" | "inventory" | "cloud" | "receipt";
type DimensionMode = "combined" | "collapsed" | "exploded";

const SCREEN_OPTIONS: {
  key: ScreenKey;
  label: string;
  darkSrc: string;
  lightSrc: string;
}[] = [
  { key: "pos", label: "POS Till", darkSrc: "/screenshots/pos-dark.png", lightSrc: "/screenshots/pos-light.png" },
  { key: "receipt", label: "Thermal Slip", darkSrc: "/screenshots/receipt-dark.png", lightSrc: "/screenshots/receipt-dark.png" },
  { key: "inventory", label: "Label & Stock", darkSrc: "/screenshots/labels-dark.png", lightSrc: "/screenshots/inventory-light.png" },
  { key: "cloud", label: "Cloud Sync", darkSrc: "/screenshots/cloud-sync-dark.png", lightSrc: "/screenshots/cloud-sync-light.png" },
  { key: "dashboard", label: "Profit BI", darkSrc: "/screenshots/dashboard-dark.png", lightSrc: "/screenshots/dashboard-light.png" },
];

const DIMENSION_MODES: {
  id: DimensionMode;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  { id: "combined", label: "Combined", icon: Combine },
  { id: "collapsed", label: "1×1 Collapse", icon: Minimize2 },
  { id: "exploded", label: "Exploded 3D", icon: Layers },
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
    ctx.fillStyle = isDark ? "#080c17" : "#f8fafc";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const grad = ctx.createLinearGradient(0, 0, 512, 320);
    grad.addColorStop(0, "rgba(37, 99, 235, 0.34)");
    grad.addColorStop(1, "rgba(245, 158, 11, 0.16)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 260);

    ctx.fillStyle = isDark ? "#94a3b8" : "#64748b";
    ctx.font = "600 20px system-ui, -apple-system, sans-serif";
    ctx.fillText("OWNER COMPANION", 36, 72);

    ctx.fillStyle = isDark ? "#ffffff" : "#0f172a";
    ctx.font = "800 34px system-ui, -apple-system, sans-serif";
    ctx.fillText("Isolated Cloud DB", 36, 118);

    ctx.fillStyle = isDark ? "rgba(16, 185, 129, 0.18)" : "rgba(16, 185, 129, 0.14)";
    ctx.beginPath();
    ctx.roundRect(36, 144, 330, 42, 21);
    ctx.fill();
    ctx.fillStyle = isDark ? "#34d399" : "#059669";
    ctx.font = "700 18px ui-monospace, monospace";
    ctx.fillText("SUPABASE RLS · SYNCED", 56, 171);

    ctx.fillStyle = isDark ? "#11192b" : "#ffffff";
    ctx.beginPath();
    ctx.roundRect(32, 218, 448, 220, 28);
    ctx.fill();
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.08)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = isDark ? "#94a3b8" : "#64748b";
    ctx.font = "600 20px system-ui, -apple-system, sans-serif";
    ctx.fillText("Live Sales & Shift Feed", 60, 264);
    ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
    ctx.font = "800 44px system-ui, -apple-system, sans-serif";
    ctx.fillText("Store #01 Online", 60, 326);

    const bars = [0.42, 0.65, 0.52, 0.78, 0.61, 0.88, 0.96, 0.84];
    bars.forEach((h, idx) => {
      const bx = 60 + idx * 48;
      const bh = h * 64;
      ctx.fillStyle = idx === 6 ? "#f59e0b" : "#2563eb";
      ctx.beginPath();
      ctx.roundRect(bx, 410 - bh, 30, bh, 8);
      ctx.fill();
    });

    const cards = [
      { title: "Thermal + Label Print", sub: "USB / Network Plug & Play", color: "#2563eb", y: 468 },
      { title: "Offline Queue", sub: "0 Pending · Delta Synced", color: "#10b981", y: 618 },
      { title: "Separate Tenant DB", sub: "Store ID Isolated via RLS", color: "#f59e0b", y: 768 },
    ];

    cards.forEach((c) => {
      ctx.fillStyle = isDark ? "#11192b" : "#ffffff";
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

function drawThermalPaperTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 384;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, 256, 384);
    ctx.fillStyle = "#0f172a";
    ctx.font = "800 20px ui-monospace, monospace";
    ctx.fillText("INVENTORIMAN", 44, 42);
    ctx.font = "600 13px ui-monospace, monospace";
    ctx.fillStyle = "#475569";
    ctx.fillText("80MM THERMAL RECEIPT", 38, 66);
    ctx.fillRect(24, 84, 208, 2);
    const lines = [
      ["Overshirt x1", "145.00"],
      ["Headphones x1", "249.00"],
      ["Weekender x1", "295.00"],
      ["SPLIT: CARD", "489.00"],
      ["SPLIT: CASH", "200.00"],
    ];
    ctx.fillStyle = "#0f172a";
    lines.forEach(([l, r], idx) => {
      const y = 118 + idx * 32;
      ctx.fillText(l, 24, y);
      ctx.fillText(r, 174, y);
    });
    ctx.fillRect(24, 286, 208, 2);
    ctx.font = "800 16px ui-monospace, monospace";
    ctx.fillText("TOTAL   689.00", 24, 318);
    // Mini barcode strips
    for (let x = 36; x < 220; x += 6) {
      ctx.fillRect(x, 336, (x % 12 === 0 ? 4 : 2), 30);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawLabelTagTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 256, 160);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 152);
    ctx.fillStyle = "#0f172a";
    ctx.font = "700 16px system-ui, sans-serif";
    ctx.fillText("MERINO OVERSHIRT", 22, 34);
    for (let x = 24; x < 232; x += 6) {
      ctx.fillRect(x, 50, x % 12 === 0 ? 4 : 2, 64);
    }
    ctx.font = "600 15px ui-monospace, monospace";
    ctx.fillText("SKU: APP-101 · M", 42, 138);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Hero3DStage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [activeScreen, setActiveScreen] = useState<ScreenKey>("pos");
  const [dimensionMode, setDimensionMode] = useState<DimensionMode>("combined");
  const [webglReady, setWebglReady] = useState(true);
  const [userRotated, setUserRotated] = useState(false);

  const dimensionModeRef = useRef<DimensionMode>("combined");
  const screenMeshRef = useRef<THREE.Mesh | null>(null);
  const phoneScreenMeshRef = useRef<THREE.Mesh | null>(null);
  const chassisMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const resetPoseRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    dimensionModeRef.current = dimensionMode;
  }, [dimensionMode]);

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
      chassisMatRef.current.color.set(isDark ? "#1a1f2c" : "#dde3ee");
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
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0.15, 0.55, 8.9);
    camera.lookAt(0, -0.05, 0);
    renderer.setSize(width, height, false);

    // Studio Lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0x1e293b, 1.4);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(3.8, 6.2, 6.5);
    scene.add(keyLight);

    const blueRim = new THREE.PointLight(0x2563eb, 9.5, 18);
    blueRim.position.set(-4.8, 2.0, -1.2);
    scene.add(blueRim);

    const amberRim = new THREE.PointLight(0xf59e0b, 7.0, 18);
    amberRim.position.set(4.8, -0.6, -1.0);
    scene.add(amberRim);

    const rig = new THREE.Group();
    scene.add(rig);

    const chassisMat = new THREE.MeshStandardMaterial({
      color: isDark ? "#1a1f2c" : "#dde3ee",
      metalness: 0.72,
      roughness: 0.26,
    });
    chassisMatRef.current = chassisMat;

    const printerBodyMat = new THREE.MeshStandardMaterial({
      color: "#141821",
      metalness: 0.45,
      roughness: 0.42,
    });

    const bezelMat = new THREE.MeshStandardMaterial({
      color: "#07090e",
      metalness: 0.3,
      roughness: 0.5,
    });

    // 1. Desktop POS Terminal
    const desktopGroup = new THREE.Group();
    rig.add(desktopGroup);

    const monitorShape = createRoundedRectShape(4.45, 2.86, 0.14);
    const monitorGeo = new THREE.ExtrudeGeometry(monitorShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.024,
      bevelSize: 0.024,
      bevelSegments: 3,
    });
    monitorGeo.center();
    desktopGroup.add(new THREE.Mesh(monitorGeo, chassisMat));

    const bezelMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.26, 2.66), bezelMat);
    bezelMesh.position.z = 0.086;
    desktopGroup.add(bezelMesh);

    const initOpt = SCREEN_OPTIONS[0];
    const texLoader = new THREE.TextureLoader();
    const initTex = texLoader.load(isDark ? initOpt.darkSrc : initOpt.lightSrc, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
    });
    const screenMat = new THREE.MeshBasicMaterial({ map: initTex });
    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.12, 2.58), screenMat);
    screenMesh.position.z = 0.092;
    desktopGroup.add(screenMesh);
    screenMeshRef.current = screenMesh;

    const ledMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
    const ledBar = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.024, 0.02), ledMat);
    ledBar.position.set(0, -1.36, 0.088);
    desktopGroup.add(ledBar);

    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.8, 0.11), chassisMat);
    neck.position.set(0, -1.7, -0.14);
    neck.rotation.x = 0.12;
    desktopGroup.add(neck);

    const baseShape = createRoundedRectShape(1.48, 0.88, 0.12);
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
    baseMesh.position.set(0, -2.08, 0.04);
    desktopGroup.add(baseMesh);

    // 2. Thermal 80mm Receipt Printer (Left Hardware Unit)
    const thermalGroup = new THREE.Group();
    rig.add(thermalGroup);

    const thermalCube = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.96, 1.18), printerBodyMat);
    thermalGroup.add(thermalCube);

    const thermalTopAccent = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.06, 1.12), chassisMat);
    thermalTopAccent.position.y = 0.49;
    thermalGroup.add(thermalTopAccent);

    const thermalLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.04, 0.03),
      new THREE.MeshBasicMaterial({ color: 0x10b981 }),
    );
    thermalLed.position.set(0.34, 0.28, 0.6);
    thermalGroup.add(thermalLed);

    const paperTex = drawThermalPaperTexture();
    const paperMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 1.05),
      new THREE.MeshBasicMaterial({ map: paperTex, side: THREE.DoubleSide }),
    );
    paperMesh.position.set(0, 0.86, 0.06);
    paperMesh.rotation.x = -0.18;
    thermalGroup.add(paperMesh);

    // 3. Barcode & QR Label Printer (Left-Lower Hardware Unit)
    const labelGroup = new THREE.Group();
    rig.add(labelGroup);

    const labelCube = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.72, 1.05), printerBodyMat);
    labelGroup.add(labelCube);

    const labelRoll = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.72, 24),
      new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.6 }),
    );
    labelRoll.rotation.z = Math.PI / 2;
    labelRoll.position.set(0, 0.25, -0.05);
    labelGroup.add(labelRoll);

    const stickerTex = drawLabelTagTexture();
    const stickerStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(0.76, 0.48),
      new THREE.MeshBasicMaterial({ map: stickerTex, side: THREE.DoubleSide }),
    );
    stickerStrip.position.set(0, 0.08, 0.74);
    stickerStrip.rotation.x = -0.78;
    labelGroup.add(stickerStrip);

    // 4. Companion Owner Smartphone (Right)
    const phoneGroup = new THREE.Group();
    rig.add(phoneGroup);

    const phoneShape = createRoundedRectShape(1.18, 2.38, 0.16);
    const phoneGeo = new THREE.ExtrudeGeometry(phoneShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    phoneGeo.center();
    phoneGroup.add(new THREE.Mesh(phoneGeo, chassisMat));

    const phoneBezel = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 2.24), bezelMat);
    phoneBezel.position.z = 0.066;
    phoneGroup.add(phoneBezel);

    const phoneTex = drawPhoneCompanionTexture(isDark);
    const phoneScreenMat = new THREE.MeshBasicMaterial({ map: phoneTex });
    const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 2.1), phoneScreenMat);
    phoneScreen.position.z = 0.072;
    phoneGroup.add(phoneScreen);
    phoneScreenMeshRef.current = phoneScreen;

    // 5. Data / Sync Orbital Ring
    const ringGeo = new THREE.RingGeometry(2.85, 2.89, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, -2.14, 0.1);
    rig.add(ring);

    // 6. Glowing Hardware Link Conduit Bar (Thermal + Label -> POS -> Mobile)
    const linkMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.55,
    });
    const linkBar = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.022, 0.022), linkMat);
    linkBar.position.set(0, -1.96, 0.25);
    rig.add(linkBar);

    // Initialize starting pose immediately
    desktopGroup.position.set(0.08, 0.24, 0.0);
    desktopGroup.rotation.set(0, 0.12, 0);
    thermalGroup.position.set(-2.95, -0.25, 0.55);
    thermalGroup.rotation.set(0, 0.34, 0);
    labelGroup.position.set(-2.82, -1.55, 1.05);
    labelGroup.rotation.set(0, 0.32, 0);
    phoneGroup.position.set(2.88, -0.52, 0.72);
    phoneGroup.rotation.set(-0.04, -0.34, 0);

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
        dragOffsetY = THREE.MathUtils.clamp(dragOffsetY + dx, -0.85, 0.85);
        dragOffsetX = THREE.MathUtils.clamp(dragOffsetX + dy, -0.36, 0.36);
        lastX = e.clientX;
        lastY = e.clientY;
        setUserRotated(true);
      } else if (!prefersReduced) {
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        targetRotY = nx * 0.13;
        targetRotX = ny * 0.07;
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

    const targets = {
      combined: {
        camZ: 8.9,
        deskPos: new THREE.Vector3(0.08, 0.24, 0),
        deskRot: new THREE.Euler(0, 0.12, 0),
        deskScale: 1,
        thermPos: new THREE.Vector3(-2.92, -0.25, 0.55),
        thermRot: new THREE.Euler(0, 0.34, 0),
        thermScale: 1,
        lblPos: new THREE.Vector3(-2.78, -1.55, 1.05),
        lblRot: new THREE.Euler(0, 0.32, 0),
        lblScale: 1,
        phonePos: new THREE.Vector3(2.84, -0.52, 0.72),
        phoneRot: new THREE.Euler(-0.04, -0.34, 0),
        phoneScale: 1,
        linkScale: 1,
      },
      collapsed: {
        camZ: 7.75,
        // Everything collapses cleanly into a compact 1x1 layered core stack
        deskPos: new THREE.Vector3(0, 0.14, 0.5),
        deskRot: new THREE.Euler(0, 0, 0),
        deskScale: 0.94,
        thermPos: new THREE.Vector3(-0.9, 0.1, -0.65),
        thermRot: new THREE.Euler(0, 0, 0),
        thermScale: 0.72,
        lblPos: new THREE.Vector3(-0.9, -0.78, -0.55),
        lblRot: new THREE.Euler(0, 0, 0),
        lblScale: 0.72,
        phonePos: new THREE.Vector3(0.88, -0.1, -0.45),
        phoneRot: new THREE.Euler(0, 0, 0),
        phoneScale: 0.85,
        linkScale: 0.35,
      },
      exploded: {
        camZ: 10.35,
        // Dimensional layers separated clearly along X, Y, Z axes
        deskPos: new THREE.Vector3(0.1, 0.48, -0.45),
        deskRot: new THREE.Euler(-0.04, 0.18, 0),
        deskScale: 0.96,
        thermPos: new THREE.Vector3(-3.05, 0.42, 0.85),
        thermRot: new THREE.Euler(0.08, 0.42, 0),
        thermScale: 1.02,
        lblPos: new THREE.Vector3(-2.85, -1.65, 1.45),
        lblRot: new THREE.Euler(-0.06, 0.38, 0),
        lblScale: 1.02,
        phonePos: new THREE.Vector3(2.96, -0.42, 1.35),
        phoneRot: new THREE.Euler(-0.06, -0.42, 0),
        phoneScale: 1.04,
        linkScale: 1.12,
      },
    };

    const animate = () => {
      const t = clock.getElapsedTime();
      const mode = dimensionModeRef.current;
      const cfg = targets[mode];
      const lerpFactor = prefersReduced ? 1 : 0.085;
      const bob = prefersReduced ? 0 : Math.sin(t * 1.25) * 0.04;

      desktopGroup.position.lerp(
        new THREE.Vector3(cfg.deskPos.x, cfg.deskPos.y + bob, cfg.deskPos.z),
        lerpFactor,
      );
      desktopGroup.rotation.x += (cfg.deskRot.x - desktopGroup.rotation.x) * lerpFactor;
      desktopGroup.rotation.y += (cfg.deskRot.y - desktopGroup.rotation.y) * lerpFactor;
      desktopGroup.scale.setScalar(
        desktopGroup.scale.x + (cfg.deskScale - desktopGroup.scale.x) * lerpFactor,
      );

      thermalGroup.position.lerp(
        new THREE.Vector3(cfg.thermPos.x, cfg.thermPos.y - bob * 0.7, cfg.thermPos.z),
        lerpFactor,
      );
      thermalGroup.rotation.x += (cfg.thermRot.x - thermalGroup.rotation.x) * lerpFactor;
      thermalGroup.rotation.y += (cfg.thermRot.y - thermalGroup.rotation.y) * lerpFactor;
      thermalGroup.scale.setScalar(
        thermalGroup.scale.x + (cfg.thermScale - thermalGroup.scale.x) * lerpFactor,
      );

      labelGroup.position.lerp(
        new THREE.Vector3(cfg.lblPos.x, cfg.lblPos.y + bob * 0.5, cfg.lblPos.z),
        lerpFactor,
      );
      labelGroup.rotation.x += (cfg.lblRot.x - labelGroup.rotation.x) * lerpFactor;
      labelGroup.rotation.y += (cfg.lblRot.y - labelGroup.rotation.y) * lerpFactor;
      labelGroup.scale.setScalar(
        labelGroup.scale.x + (cfg.lblScale - labelGroup.scale.x) * lerpFactor,
      );

      phoneGroup.position.lerp(
        new THREE.Vector3(cfg.phonePos.x, cfg.phonePos.y + bob * 1.15, cfg.phonePos.z),
        lerpFactor,
      );
      phoneGroup.rotation.x += (cfg.phoneRot.x - phoneGroup.rotation.x) * lerpFactor;
      phoneGroup.rotation.y += (cfg.phoneRot.y - phoneGroup.rotation.y) * lerpFactor;
      phoneGroup.scale.setScalar(
        phoneGroup.scale.x + (cfg.phoneScale - phoneGroup.scale.x) * lerpFactor,
      );

      linkBar.scale.x += (cfg.linkScale - linkBar.scale.x) * lerpFactor;
      camera.position.z += (cfg.camZ - camera.position.z) * lerpFactor;
      if (!prefersReduced) {
        paperMesh.position.y = 0.84 + Math.sin(t * 2.1) * 0.03;
        linkMat.opacity = 0.35 + Math.sin(t * 3.0) * 0.2;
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
      bezelMesh.geometry.dispose();
      neck.geometry.dispose();
      baseGeo.dispose();
      thermalCube.geometry.dispose();
      thermalTopAccent.geometry.dispose();
      thermalLed.geometry.dispose();
      paperMesh.geometry.dispose();
      labelCube.geometry.dispose();
      labelRoll.geometry.dispose();
      stickerStrip.geometry.dispose();
      phoneGeo.dispose();
      ringGeo.dispose();
      linkBar.geometry.dispose();
      chassisMat.dispose();
      printerBodyMat.dispose();
      bezelMat.dispose();
      ledMat.dispose();
      ringMat.dispose();
      linkMat.dispose();
      paperTex.dispose();
      stickerTex.dispose();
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
    <div className="relative flex flex-col gap-3.5">
      <div
        ref={containerRef}
        className="relative h-[410px] w-full overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-100 via-white to-blue-50/80 shadow-xl sm:h-[470px] lg:h-[520px] dark:border-white/15 dark:from-[#0d1220] dark:via-[#080a11] dark:to-[#111829]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl dark:bg-blue-600/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl dark:bg-amber-500/20"
        />

        {webglReady ? (
          <canvas
            ref={canvasRef}
            role="img"
            aria-label="Interactive 3D render of InventoriMan desktop POS terminal, thermal receipt printer, barcode label printer, and mobile companion app. Drag to rotate or switch between Combined, 1x1 Collapse, and Exploded 3D views."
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

        {/* Top-left: 3D Dimension Mode Switcher (Combined / 1x1 Collapse / Exploded) */}
        <div
          role="group"
          aria-label="3D assembly dimension mode"
          className="absolute top-3.5 left-3.5 z-20 flex flex-wrap items-center gap-1 rounded-2xl border border-slate-200/80 bg-white/90 p-1 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-black/65"
        >
          {DIMENSION_MODES.map((m) => {
            const Icon = m.icon;
            const active = dimensionMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setDimensionMode(m.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  active
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10",
                )}
              >
                <Icon size={13} aria-hidden="true" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Top-right: Hardware Legend / Reset View */}
        <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2">
          <div className="pointer-events-none hidden sm:flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/85 px-3 py-1.5 text-xs font-medium text-slate-700 backdrop-blur-md dark:border-white/15 dark:bg-black/60 dark:text-slate-200">
            <Printer size={13} className="text-emerald-500" aria-hidden="true" />
            <span>Thermal & Label</span>
            <span className="text-slate-400">·</span>
            <Monitor size={13} className="text-blue-500" aria-hidden="true" />
            <span>POS</span>
            <span className="text-slate-400">·</span>
            <Smartphone size={13} className="text-amber-500" aria-hidden="true" />
            <span>Mobile</span>
          </div>
          {userRotated && (
            <button
              type="button"
              onClick={() => resetPoseRef.current?.()}
              aria-label="Reset 3D camera angle"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md transition-colors hover:bg-white dark:border-white/15 dark:bg-black/60 dark:text-slate-200 dark:hover:bg-black/80 cursor-pointer"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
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
          Drag to orbit · Combine, 1×1 collapse, or explode 3D hardware
        </span>
      </div>
    </div>
  );
}
