"use client";

import React, {
  Component,
  ErrorInfo,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, MapPin } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { HOTEL_IMAGES, loadHotelTextureWithFallback } from "@/lib/hotelMedia";
import { HOTEL_INFO } from "@/lib/data/hotel-data";

gsap.registerPlugin(ScrollTrigger);

interface SceneChapter {
  id: string;
  tag: string;
  title: string;
  description: string;
  start: number;
  end: number;
  showCta?: boolean;
}

const SCENE_CHAPTERS: SceneChapter[] = [
  {
    id: "exterior",
    tag: "01 / EXTERIOR & ENTRANCE",
    title: "Hotel Arrival",
    description:
      "Approaching Ikeja Airport View Hotel & Apartments on 6 Olaide Tomori Street, Ikeja, with warm architectural lighting and a welcoming entrance.",
    start: 0.015,
    end: 0.14,
  },
  {
    id: "lobby",
    tag: "02 / RECEPTION & LOBBY",
    title: "Reception & Lobby",
    description:
      "Stepping from the entrance into our 24-hour reception and calm hospitality lobby near Computer Village and Ikeja Train Station.",
    start: 0.15,
    end: 0.28,
  },
  {
    id: "suite",
    tag: "03 / EXECUTIVE SUITE",
    title: "Apartments & Suites",
    description:
      "Moving through our spacious Apartment (2 Guests • 1 Bed • 2 Bath) with warm wood tones, seating area, and thoughtful interior lighting.",
    start: 0.29,
    end: 0.43,
  },
  {
    id: "bedroom",
    tag: "04 / BEDROOM",
    title: "Guest Rooms",
    description:
      "Transitioning into our Airport View, Dulux, and Standard rooms layered with soft linens, bedside lighting, and 24-hour power supply.",
    start: 0.44,
    end: 0.57,
  },
  {
    id: "balcony",
    tag: "05 / BALCONY",
    title: "Rooftop & Balcony View",
    description:
      "Stepping out onto the terrace and Rooftop Lounge & Bar, opening toward the local airport and Ikeja train station area.",
    start: 0.58,
    end: 0.72,
  },
  {
    id: "airport-view",
    tag: "06 / AIRPORT VIEW",
    title: "Overlooking the Airport",
    description:
      "Approx. 1 km from the Local Airport and 3 km from Murtala Muhammed International Airport, looking outward toward the runway corridor.",
    start: 0.73,
    end: 0.85,
  },
  {
    id: "takeoff",
    tag: "07 / RUNWAY & TAKE-OFF",
    title: "Aircraft Take-Off",
    description:
      "Experience the closeness of Lagos aviation as an aircraft accelerates along the runway and lifts into the dusk sky.",
    start: 0.86,
    end: 1.0,
    showCta: true,
  },
];

/* -------------------------------------------------------------------------- */
/* Procedural Surface Textures (CanvasTexture)                                */
/* -------------------------------------------------------------------------- */

function createHorizonCanvas(): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#0b101b");
  grad.addColorStop(0.55, "#1f2433");
  grad.addColorStop(0.85, "#593b25");
  grad.addColorStop(1, "#181310");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);
  return canvas;
}

function createFacadeCanvas(): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#221d1a";
  ctx.fillRect(0, 0, 512, 512);

  const cols = 4;
  const rows = 6;
  const cellW = 512 / cols;
  const cellH = 512 / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = (r + c * 2) % 3 !== 0;
      ctx.fillStyle = lit ? "rgba(251, 191, 36, 0.48)" : "rgba(38, 46, 62, 0.75)";
      ctx.fillRect(c * cellW + 12, r * cellH + 10, cellW - 24, cellH - 20);
      ctx.strokeStyle = "rgba(197, 168, 128, 0.38)";
      ctx.lineWidth = 2;
      ctx.strokeRect(c * cellW + 12, r * cellH + 10, cellW - 24, cellH - 20);
    }
  }
  return canvas;
}

function createLobbyCanvas(): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#2e241d";
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = "rgba(212, 188, 150, 0.16)";
  ctx.fillRect(24, 24, 464, 464);
  return canvas;
}

function createWoodCanvas(): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#563b28";
  ctx.fillRect(0, 0, 512, 512);
  return canvas;
}

function createStoneFloorTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#26211e";
  ctx.fillRect(0, 0, 512, 512);

  const tiles = 4;
  const size = 512 / tiles;
  for (let r = 0; r < tiles; r++) {
    for (let c = 0; c < tiles; c++) {
      const shade = 40 + ((r * 7 + c * 13) % 5) * 4;
      ctx.fillStyle = `rgb(${shade + 10}, ${shade + 5}, ${shade})`;
      ctx.fillRect(c * size + 2, r * size + 2, size - 4, size - 4);

      // Subtle marble vein
      ctx.strokeStyle = "rgba(225, 210, 190, 0.08)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(c * size + 8, r * size + 16);
      ctx.quadraticCurveTo(
        c * size + size * 0.5,
        r * size + size * 0.65,
        c * size + size - 8,
        r * size + size - 12
      );
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 12);
  tex.anisotropy = 8;
  return tex;
}

function createWoodTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#563b28";
  ctx.fillRect(0, 0, 512, 512);

  const planks = 16;
  const h = 512 / planks;
  for (let i = 0; i < planks; i++) {
    const y = i * h;
    const shift = ((i * 29) % 13) - 6;
    ctx.fillStyle = `rgb(${94 + shift}, ${64 + Math.round(shift * 0.7)}, ${43 + Math.round(shift * 0.5)})`;
    ctx.fillRect(0, y, 512, h - 1.2);

    ctx.strokeStyle = "rgba(25, 14, 7, 0.28)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y + h * 0.45);
    ctx.bezierCurveTo(170, y + h * 0.28, 340, y + h * 0.62, 512, y + h * 0.45);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 6);
  tex.anisotropy = 8;
  return tex;
}

function createFacadeTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#221d1a";
  ctx.fillRect(0, 0, 512, 512);

  // Architectural window bays & warm interior glow
  const cols = 4;
  const rows = 6;
  const cellW = 512 / cols;
  const cellH = 512 / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = (r + c * 2) % 3 !== 0;
      ctx.fillStyle = lit ? "rgba(251, 191, 36, 0.48)" : "rgba(38, 46, 62, 0.75)";
      ctx.fillRect(c * cellW + 12, r * cellH + 10, cellW - 24, cellH - 20);

      ctx.strokeStyle = "rgba(197, 168, 128, 0.38)";
      ctx.lineWidth = 2;
      ctx.strokeRect(c * cellW + 12, r * cellH + 10, cellW - 24, cellH - 20);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

function createFabricTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#e6dfd3";
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = "rgba(140, 125, 108, 0.14)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 256; i += 6) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

function createRunwayTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 2048;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#161920";
  ctx.fillRect(0, 0, 512, 2048);

  // Subtle asphalt speckles
  for (let i = 0; i < 1800; i++) {
    const x = (i * 97) % 512;
    const y = (i * 233) % 2048;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.18)";
    ctx.fillRect(x, y, 2, 3);
  }

  // Edge markings
  ctx.fillStyle = "rgba(236, 234, 228, 0.82)";
  ctx.fillRect(34, 0, 10, 2048);
  ctx.fillRect(468, 0, 10, 2048);

  // Threshold piano keys near bottom
  for (let x = 64; x <= 424; x += 48) {
    if (Math.abs(x - 256) < 28) continue;
    ctx.fillStyle = "rgba(245, 243, 238, 0.85)";
    ctx.fillRect(x, 1860, 24, 140);
  }

  // Edge lights
  for (let y = 40; y < 2048; y += 128) {
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(18, y, 5.5, 0, Math.PI * 2);
    ctx.arc(494, y, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Centerline dashes
  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  for (let y = 24; y < 1820; y += 136) {
    ctx.fillRect(250, y, 12, 74);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  tex.anisotropy = 8;
  return tex;
}

function createSoftMistTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    8,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(255, 224, 178, 0.38)");
  grad.addColorStop(0.45, "rgba(212, 175, 122, 0.14)");
  grad.addColorStop(1, "rgba(24, 19, 16, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/* -------------------------------------------------------------------------- */
/* Continuous Camera Path & 7-Scene 3D Environment                            */
/* -------------------------------------------------------------------------- */

function WalkthroughCameraRig({
  progressRef,
  cameraCurve,
  lookCurve,
  bgColorRef,
  fogRef,
  keyLightRef,
}: {
  progressRef: React.MutableRefObject<number>;
  cameraCurve: THREE.CatmullRomCurve3;
  lookCurve: THREE.CatmullRomCurve3;
  bgColorRef: React.MutableRefObject<THREE.Color | null>;
  fogRef: React.MutableRefObject<THREE.FogExp2 | null>;
  keyLightRef: React.MutableRefObject<THREE.DirectionalLight | null>;
}) {
  const { camera } = useThree();
  const smoothedP = useRef(0);
  const posVec = useMemo(() => new THREE.Vector3(), []);
  const lookVec = useMemo(() => new THREE.Vector3(), []);

  const colExterior = useMemo(() => new THREE.Color("#1c1511"), []);
  const colInterior = useMemo(() => new THREE.Color("#18120e"), []);
  const colBalcony = useMemo(() => new THREE.Color("#151722"), []);
  const colRunway = useMemo(() => new THREE.Color("#0b101b"), []);
  const tempColor = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const factor = 1 - Math.exp(-dt * 8.5);
    smoothedP.current = THREE.MathUtils.lerp(
      smoothedP.current,
      progressRef.current,
      factor
    );

    const t = THREE.MathUtils.clamp(smoothedP.current, 0, 1);
    cameraCurve.getPointAt(t, posVec);
    lookCurve.getPointAt(t, lookVec);

    camera.position.copy(posVec);
    camera.lookAt(lookVec);

    // Subtle atmospheric lighting transition from exterior -> interiors -> balcony -> dusk runway
    if (t < 0.25) {
      tempColor.lerpColors(colExterior, colInterior, t / 0.25);
    } else if (t < 0.65) {
      tempColor.lerpColors(colInterior, colBalcony, (t - 0.25) / 0.4);
    } else {
      tempColor.lerpColors(colBalcony, colRunway, (t - 0.65) / 0.35);
    }

    if (bgColorRef.current) {
      bgColorRef.current.copy(tempColor);
    }
    if (fogRef.current) {
      fogRef.current.color.copy(tempColor);
      fogRef.current.density = THREE.MathUtils.lerp(0.017, 0.011, t);
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(2.5, 1.8, t);
    }
  });

  return null;
}

function HotelWalkthroughWorld({
  progressRef,
}: {
  progressRef: React.MutableRefObject<number>;
}) {
  const aircraftRef = useRef<THREE.Group>(null);
  const mistLeftRef = useRef<THREE.Mesh>(null);
  const mistRightRef = useRef<THREE.Mesh>(null);
  const bgColorRef = useRef<THREE.Color | null>(null);
  const fogRef = useRef<THREE.FogExp2 | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const smoothed = useRef(0);

  const { cameraCurve, lookCurve } = useMemo(() => {
    // 1. Exterior -> 2. Lobby -> 3. Executive Suite -> 4. Bedroom -> 5. Balcony -> 6. Airport View -> 7. Runway & Take-off
    const camPoints = [
      new THREE.Vector3(0, 2.3, 36),       // 0.00: Exterior approach
      new THREE.Vector3(0, 1.85, 24),      // 0.12: Hotel entrance canopy
      new THREE.Vector3(-1.35, 1.75, 13),  // 0.22: Reception & lobby sweep
      new THREE.Vector3(1.5, 1.78, 1.5),   // 0.34: Executive suite living lounge
      new THREE.Vector3(-0.6, 1.78, -5.5), // 0.42: Multi-angle turn toward suite bedroom doorway
      new THREE.Vector3(-1.15, 1.72, -13), // 0.52: Bedroom sanctuary
      new THREE.Vector3(0.2, 2.05, -22.2), // 0.65: Stepping onto balcony
      new THREE.Vector3(0.4, 2.8, -25.5),  // 0.78: Balcony vantage overlooking airport
      new THREE.Vector3(2.8, 4.4, -33.5),  // 0.89: Airport corridor reveal
      new THREE.Vector3(4.5, 6.4, -41),    // 1.00: Runway & aircraft take-off
    ];

    const lookPoints = [
      new THREE.Vector3(0, 2.2, 20),       // Looking at exterior & entrance
      new THREE.Vector3(0.4, 1.6, 10),     // Looking through entrance into lobby
      new THREE.Vector3(-0.2, 1.5, 0),     // Framing reception & executive suite entrance
      new THREE.Vector3(0.8, 1.45, -6),    // Multi-angle view across executive suite
      new THREE.Vector3(0.2, 1.45, -14),   // Framing bedroom bed & headboard
      new THREE.Vector3(0, 1.7, -24),      // Looking through bedroom glass doors to balcony
      new THREE.Vector3(0, 2.0, -38),      // Opening up balcony horizon
      new THREE.Vector3(0, 2.2, -54),      // Broad airport & runway corridor
      new THREE.Vector3(0, 3.6, -65),      // Tracking aircraft acceleration
      new THREE.Vector3(0, 8.2, -84),      // Skyward take-off finish
    ];

    return {
      cameraCurve: new THREE.CatmullRomCurve3(camPoints, false, "catmullrom", 0.45),
      lookCurve: new THREE.CatmullRomCurve3(lookPoints, false, "catmullrom", 0.45),
    };
  }, []);

  const textures = useMemo(() => {
    const stoneFloor = createStoneFloorTexture();
    const woodFloor = createWoodTexture();
    const facadeGlass = createFacadeTexture();
    const fabric = createFabricTexture();
    const runwayTex = createRunwayTexture();
    const mist = createSoftMistTexture();

    const exteriorPhoto = loadHotelTextureWithFallback(
      HOTEL_IMAGES.exterior,
      createFacadeCanvas
    );
    const lobbyPhoto = loadHotelTextureWithFallback(
      HOTEL_IMAGES.lobby,
      createLobbyCanvas
    );
    const apartmentPhoto = loadHotelTextureWithFallback(
      HOTEL_IMAGES.apartment,
      createWoodCanvas
    );
    const rooftopPhoto = loadHotelTextureWithFallback(
      HOTEL_IMAGES.rooftop,
      createHorizonCanvas
    );
    const airportViewPhoto = loadHotelTextureWithFallback(
      HOTEL_IMAGES.airportView,
      createHorizonCanvas
    );

    return {
      stoneFloor,
      woodFloor,
      facadeGlass,
      fabric,
      runwayTex,
      mist,
      exteriorPhoto,
      lobbyPhoto,
      apartmentPhoto,
      rooftopPhoto,
      airportViewPhoto,
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.stoneFloor?.dispose();
      textures.woodFloor?.dispose();
      textures.facadeGlass?.dispose();
      textures.fabric?.dispose();
      textures.runwayTex?.dispose();
      textures.mist?.dispose();
      textures.exteriorPhoto.dispose();
      textures.lobbyPhoto.dispose();
      textures.apartmentPhoto.dispose();
      textures.rooftopPhoto.dispose();
      textures.airportViewPhoto.dispose();
    };
  }, [textures]);

  useFrame(() => {
    smoothed.current = THREE.MathUtils.lerp(
      smoothed.current,
      progressRef.current,
      0.12
    );
    const p = smoothed.current;

    // Gentle exterior golden-hour mist parting on approach (0 -> 0.22)
    const mistOffset = THREE.MathUtils.smoothstep(p, 0, 0.22) * 4.5;
    if (mistLeftRef.current) mistLeftRef.current.position.x = -3.8 - mistOffset;
    if (mistRightRef.current) mistRightRef.current.position.x = 3.8 + mistOffset;

    // Aircraft roll & climb along the runway during Scenes 6–7 (72% -> 100%)
    if (aircraftRef.current) {
      const takeoffT = THREE.MathUtils.clamp((p - 0.72) / 0.28, 0, 1);
      const climbT = Math.max(0, (takeoffT - 0.32) / 0.68);

      aircraftRef.current.position.z = THREE.MathUtils.lerp(-45, -80, takeoffT);
      aircraftRef.current.position.y = -0.75 + climbT * climbT * 10.2;
      aircraftRef.current.rotation.x = THREE.MathUtils.lerp(0, 0.15, climbT);
    }
  });

  const runwayLights = useMemo(
    () => Array.from({ length: 14 }, (_, i) => -32 - i * 3.4),
    []
  );

  return (
    <>
      <color ref={bgColorRef} attach="background" args={["#1c1511"]} />
      <fogExp2 ref={fogRef} attach="fog" args={["#1c1511", 0.017]} />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.5}
          color="#ffd096"
          position={[0, 12, 16]}
          scale={[26, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.7}
          color="#ffe6c2"
          position={[0, 6, -12]}
          scale={[16, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#8fb3e8"
          position={[0, 12, -55]}
          scale={[28, 7, 1]}
        />
      </Environment>

      <ambientLight intensity={0.62} color="#ffe2bd" />
      <directionalLight
        ref={keyLightRef}
        position={[14, 18, 22]}
        intensity={2.5}
        color="#ffc278"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[0, 3.8, 12]} intensity={2.2} color="#f59e0b" distance={16} />
      <pointLight position={[0, 3.8, 0]} intensity={2.4} color="#fbbf24" distance={16} />
      <pointLight position={[0, 3.6, -13]} intensity={2.2} color="#fde68a" distance={16} />
      <pointLight position={[0, 4.0, -34]} intensity={1.8} color="#60a5fa" distance={26} />

      <WalkthroughCameraRig
        progressRef={progressRef}
        cameraCurve={cameraCurve}
        lookCurve={lookCurve}
        bgColorRef={bgColorRef}
        fogRef={fogRef}
        keyLightRef={keyLightRef}
      />

      {/* ================================================================= */}
      {/* SCENE 1 (0%-14%): EXTERIOR APPROACH & ARCHITECTURAL ENTRANCE      */}
      {/* ================================================================= */}
      {textures.mist && (
        <>
          <mesh ref={mistLeftRef} position={[-3.8, 2.4, 28]}>
            <planeGeometry args={[12, 6]} />
            <meshBasicMaterial
              map={textures.mist}
              transparent
              opacity={0.75}
              depthWrite={false}
            />
          </mesh>
          <mesh ref={mistRightRef} position={[3.8, 2.4, 27]}>
            <planeGeometry args={[12, 6]} />
            <meshBasicMaterial
              map={textures.mist}
              transparent
              opacity={0.75}
              depthWrite={false}
            />
          </mesh>
        </>
      )}

      {/* Exterior Driveway & Bollard Lighting */}
      <mesh position={[0, -1.25, 29]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 18]} />
        <meshStandardMaterial color="#1b1817" roughness={0.65} metalness={0.1} />
      </mesh>
      {[29, 25.5].map((zPos, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[-3.6, -0.75, zPos]}>
            <cylinderGeometry args={[0.08, 0.08, 0.9, 12]} />
            <meshStandardMaterial color="#38302b" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[-3.6, -0.26, zPos]}>
            <sphereGeometry args={[0.1, 10, 10]} />
            <meshStandardMaterial color="#fef3c7" emissive="#f59e0b" emissiveIntensity={1.8} />
          </mesh>
          <mesh position={[3.6, -0.75, zPos]}>
            <cylinderGeometry args={[0.08, 0.08, 0.9, 12]} />
            <meshStandardMaterial color="#38302b" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[3.6, -0.26, zPos]}>
            <sphereGeometry args={[0.1, 10, 10]} />
            <meshStandardMaterial color="#fef3c7" emissive="#f59e0b" emissiveIntensity={1.8} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Hotel Multi-Story Architectural Facade & Entrance Portal (z = 22) */}
      <group position={[0, 2.2, 22]}>
        <mesh position={[-5.4, 1.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.6, 8.6, 1.8]} />
          <meshStandardMaterial
            map={textures.facadeGlass}
            roughness={0.35}
            metalness={0.45}
          />
        </mesh>
        <mesh position={[5.4, 1.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.6, 8.6, 1.8]} />
          <meshStandardMaterial
            map={textures.facadeGlass}
            roughness={0.35}
            metalness={0.45}
          />
        </mesh>
        {/* Upper Bridge Crown (uses /images/hotel/exterior.jpg when available) */}
        <mesh position={[0, 4.6, 0]} castShadow>
          <boxGeometry args={[15.4, 2.2, 1.8]} />
          <meshStandardMaterial
            map={textures.exteriorPhoto}
            roughness={0.35}
            metalness={0.45}
          />
        </mesh>
        {/* Champagne Bronze Entrance Canopy */}
        <mesh position={[0, 1.8, 1.3]} castShadow>
          <boxGeometry args={[7.4, 0.35, 2.6]} />
          <meshStandardMaterial color="#b4844c" roughness={0.26} metalness={0.85} />
        </mesh>
        <mesh position={[0, 1.6, 2.55]}>
          <boxGeometry args={[6.8, 0.06, 0.08]} />
          <meshStandardMaterial color="#fde68a" emissive="#f59e0b" emissiveIntensity={1.5} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* SCENE 2 -> SCENE 5 CONTINUOUS INTERIOR FLOOR & ARCHITECTURAL WALLS*/}
      {/* ================================================================= */}
      {/* Lobby Stone Floor (z = 22 to z = 6) */}
      <mesh position={[0, -1.2, 14]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 18]} />
        <meshStandardMaterial
          map={textures.stoneFloor}
          roughness={0.35}
          metalness={0.18}
        />
      </mesh>

      {/* Suite & Bedroom Warm Wood Floor (z = 6 to z = -19) */}
      <mesh position={[0, -1.18, -6.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[13, 25]} />
        <meshStandardMaterial
          map={textures.woodFloor}
          roughness={0.45}
          metalness={0.12}
        />
      </mesh>

      {/* Exterior Corridor Side Walls */}
      <mesh position={[-6.4, 1.8, 1.5]} receiveShadow>
        <boxGeometry args={[0.4, 6.2, 42]} />
        <meshStandardMaterial color="#251e19" roughness={0.55} />
      </mesh>
      <mesh position={[6.4, 1.8, 1.5]} receiveShadow>
        <boxGeometry args={[0.4, 6.2, 42]} />
        <meshStandardMaterial color="#251e19" roughness={0.55} />
      </mesh>
      {/* Ceiling Plane with Warm Cove Accent */}
      <mesh position={[0, 4.9, 1.5]}>
        <boxGeometry args={[13.2, 0.25, 42]} />
        <meshStandardMaterial color="#1d1815" roughness={0.65} />
      </mesh>

      {/* ================================================================= */}
      {/* SCENE 2 (14%-28%): RECEPTION & LOBBY                              */}
      {/* ================================================================= */}
      <group position={[2.6, -0.35, 13]}>
        {/* Reception Counter */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.5, 1.65, 4.4]} />
          <meshStandardMaterial color="#3c2d22" roughness={0.35} metalness={0.28} />
        </mesh>
        <mesh position={[-0.76, 0.45, 0]}>
          <boxGeometry args={[0.06, 0.14, 4.0]} />
          <meshStandardMaterial
            color="#fde68a"
            emissive="#f59e0b"
            emissiveIntensity={1.5}
          />
        </mesh>
        {/* Back Feature Wall (uses /images/hotel/lobby.jpg when available) */}
        <mesh position={[2.8, 1.8, 0]} receiveShadow>
          <boxGeometry args={[0.25, 5.2, 5.2]} />
          <meshStandardMaterial map={textures.lobbyPhoto} roughness={0.45} />
        </mesh>
      </group>

      {/* Lobby Lounge Seating (Left Side, z = 13) */}
      <group position={[-3.2, -0.65, 13.2]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.5, 0.75, 2.2]} />
          <meshStandardMaterial map={textures.fabric} color="#c7b59e" roughness={0.85} />
        </mesh>
        <mesh position={[1.4, -0.1, 0]} castShadow>
          <cylinderGeometry args={[0.6, 0.6, 0.45, 20]} />
          <meshStandardMaterial color="#3b2f28" roughness={0.3} metalness={0.35} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* SCENE 3 (28%-43%): EXECUTIVE SUITE LIVING LOUNGE                  */}
      {/* ================================================================= */}
      {/* Suite Partition Archway (z = 5.5) */}
      <group position={[0, 1.8, 5.5]}>
        <mesh position={[-4.5, 0, 0]} castShadow>
          <boxGeometry args={[3.8, 6.0, 0.45]} />
          <meshStandardMaterial color="#2b231d" roughness={0.5} />
        </mesh>
        <mesh position={[4.5, 0, 0]} castShadow>
          <boxGeometry args={[3.8, 6.0, 0.45]} />
          <meshStandardMaterial color="#2b231d" roughness={0.5} />
        </mesh>
        <mesh position={[0, 2.5, 0]}>
          <boxGeometry args={[5.4, 0.25, 0.5]} />
          <meshStandardMaterial color="#b4844c" metalness={0.8} roughness={0.28} />
        </mesh>
      </group>

      {/* Suite Living Room Sofa & Coffee Table (z = -0.5) */}
      <group position={[-2.6, -0.6, -0.5]}>
        {/* Woven Rug */}
        <mesh position={[1.2, -0.56, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[4.4, 5.0]} />
          <meshStandardMaterial map={textures.fabric} color="#9e8f7d" roughness={0.9} />
        </mesh>
        {/* Sofa Base & Cushions */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.85, 3.8]} />
          <meshStandardMaterial map={textures.fabric} color="#d6c8b6" roughness={0.85} />
        </mesh>
        <mesh position={[-0.6, 0.65, 0]} castShadow>
          <boxGeometry args={[0.4, 0.65, 3.8]} />
          <meshStandardMaterial map={textures.fabric} color="#cbbba6" roughness={0.85} />
        </mesh>
        {/* Coffee Table */}
        <mesh position={[1.8, -0.15, 0]} castShadow>
          <boxGeometry args={[1.1, 0.45, 1.8]} />
          <meshStandardMaterial color="#473324" roughness={0.3} metalness={0.25} />
        </mesh>
      </group>

      {/* Executive Desk & Media Console (Right Side, z = -1.5) */}
      <group position={[3.4, -0.45, -1.5]}>
        <mesh castShadow>
          <boxGeometry args={[1.4, 0.14, 3.2]} />
          <meshStandardMaterial color="#593f2b" roughness={0.3} metalness={0.25} />
        </mesh>
        <mesh position={[2.6, 1.8, 0]}>
          <boxGeometry args={[0.12, 1.6, 2.8]} />
          <meshStandardMaterial map={textures.apartmentPhoto} roughness={0.25} metalness={0.35} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* SCENE 4 (43%-57%): BEDROOM SANCTUARY                              */}
      {/* ================================================================= */}
      {/* Bedroom Threshold Portal (z = -8.5) */}
      <group position={[0, 1.8, -8.5]}>
        <mesh position={[-4.6, 0, 0]} castShadow>
          <boxGeometry args={[3.6, 6.0, 0.4]} />
          <meshStandardMaterial color="#2a221c" roughness={0.5} />
        </mesh>
        <mesh position={[4.6, 0, 0]} castShadow>
          <boxGeometry args={[3.6, 6.0, 0.4]} />
          <meshStandardMaterial color="#2a221c" roughness={0.5} />
        </mesh>
      </group>

      {/* King Bed, Headboard & Bedside Lamps (z = -14) */}
      <group position={[1.6, -0.7, -14]}>
        {/* Mattress & Duvet */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.8, 0.85, 4.2]} />
          <meshStandardMaterial map={textures.fabric} color="#ebe5da" roughness={0.85} />
        </mesh>
        {/* Pillows */}
        <mesh position={[1.2, 0.55, -0.9]} castShadow>
          <boxGeometry args={[0.7, 0.3, 1.4]} />
          <meshStandardMaterial map={textures.fabric} color="#f5f0e6" roughness={0.85} />
        </mesh>
        <mesh position={[1.2, 0.55, 0.9]} castShadow>
          <boxGeometry args={[0.7, 0.3, 1.4]} />
          <meshStandardMaterial map={textures.fabric} color="#f5f0e6" roughness={0.85} />
        </mesh>
        {/* Walnut Headboard & Backlit Halo */}
        <mesh position={[1.95, 0.85, 0]} castShadow>
          <boxGeometry args={[0.32, 2.5, 4.6]} />
          <meshStandardMaterial color="#593b27" roughness={0.45} />
        </mesh>
        <mesh position={[1.76, 1.65, 0]}>
          <boxGeometry args={[0.05, 0.08, 4.3]} />
          <meshStandardMaterial
            color="#fde68a"
            emissive="#f59e0b"
            emissiveIntensity={1.6}
          />
        </mesh>
        {/* Glowing Bedside Pendant Globes */}
        <mesh position={[1.35, 1.6, -2.5]}>
          <sphereGeometry args={[0.2, 14, 14]} />
          <meshStandardMaterial color="#fef3c7" emissive="#fbbf24" emissiveIntensity={1.8} />
        </mesh>
        <mesh position={[1.35, 1.6, 2.5]}>
          <sphereGeometry args={[0.2, 14, 14]} />
          <meshStandardMaterial color="#fef3c7" emissive="#fbbf24" emissiveIntensity={1.8} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* SCENE 5 (57%-72%): BALCONY OPENING TO AIRPORT HORIZON             */}
      {/* ================================================================= */}
      {/* Balcony Terrace Deck (z = -23.5) */}
      <mesh position={[0, -1.2, -22.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 7]} />
        <meshStandardMaterial
          map={textures.stoneFloor}
          roughness={0.4}
          metalness={0.15}
        />
      </mesh>

      <group position={[0, -0.1, -25.2]}>
        {/* Balcony Mullion Columns */}
        <mesh position={[-5.4, 1.7, 0]} castShadow>
          <boxGeometry args={[2.6, 5.6, 0.45]} />
          <meshStandardMaterial color="#2a2420" roughness={0.6} />
        </mesh>
        <mesh position={[5.4, 1.7, 0]} castShadow>
          <boxGeometry args={[2.6, 5.6, 0.45]} />
          <meshStandardMaterial map={textures.rooftopPhoto} roughness={0.55} />
        </mesh>
        {/* Glass Balcony Railing & Champagne Handrail */}
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[8.4, 1.85, 0.1]} />
          <meshPhysicalMaterial
            color="#d8e6f3"
            transparent
            opacity={0.3}
            roughness={0.08}
            transmission={0.6}
          />
        </mesh>
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[8.5, 0.1, 0.16]} />
          <meshStandardMaterial color="#d4bc96" metalness={0.85} roughness={0.22} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* SCENE 6 & 7 (72%-100%): AIRPORT GROUNDS, RUNWAY & TAKE-OFF        */}
      {/* ================================================================= */}
      {/* Distant Ikeja Airport Control Tower & Apron Silhouettes */}
      <group position={[-14, -1.8, -52]}>
        <mesh position={[0, 6.5, 0]}>
          <cylinderGeometry args={[0.9, 1.3, 13, 16]} />
          <meshStandardMaterial color="#222938" roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[0, 13.6, 0]}>
          <cylinderGeometry args={[2.1, 1.5, 1.8, 16]} />
          <meshStandardMaterial color="#334155" roughness={0.25} metalness={0.6} />
        </mesh>
        <mesh position={[0, 14.9, 0]}>
          <sphereGeometry args={[0.3, 10, 10]} />
          <meshStandardMaterial color="#fde68a" emissive="#f59e0b" emissiveIntensity={2.2} />
        </mesh>
      </group>

      {/* Airport Runway Surface */}
      <mesh position={[0, -1.9, -58]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 64]} />
        <meshStandardMaterial
          map={textures.runwayTex}
          roughness={0.62}
          metalness={0.14}
        />
      </mesh>

      {/* Runway Edge Beacon Nodes */}
      {runwayLights.map((zPos, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[-7.3, -1.78, zPos]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#f59e0b"
              emissiveIntensity={1.8}
            />
          </mesh>
          <mesh position={[7.3, -1.78, zPos]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#f59e0b"
              emissiveIntensity={1.8}
            />
          </mesh>
        </React.Fragment>
      ))}

      {/* Dusk Horizon Glow Band & Airport View Backdrop */}
      <mesh position={[0, 6.5, -94]}>
        <planeGeometry args={[92, 28]} />
        <meshBasicMaterial map={textures.airportViewPhoto} transparent opacity={0.32} />
      </mesh>
      <mesh position={[0, 2.2, -92]}>
        <planeGeometry args={[80, 7]} />
        <meshBasicMaterial color="#d49b54" transparent opacity={0.22} />
      </mesh>

      {/* Sculpted Aircraft Performing Roll & Take-Off Climb */}
      <group ref={aircraftRef} position={[0, -0.75, -45]}>
        {/* Fuselage */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.52, 0.58, 9.2, 22]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.22} metalness={0.75} />
        </mesh>
        {/* Nose Cone & Cockpit Visor */}
        <mesh position={[0, 0, -5.3]} rotation={[-Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.52, 1.5, 22]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.75} />
        </mesh>
        <mesh position={[0, 0.25, -4.4]}>
          <boxGeometry args={[0.64, 0.22, 0.7]} />
          <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.9} />
        </mesh>
        {/* Swept Main Wings */}
        <mesh position={[-3.3, -0.08, 0.5]} rotation={[0, 0.28, 0]} castShadow>
          <boxGeometry args={[6.6, 0.12, 1.6]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.68} />
        </mesh>
        <mesh position={[3.3, -0.08, 0.5]} rotation={[0, -0.28, 0]} castShadow>
          <boxGeometry args={[6.6, 0.12, 1.6]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.68} />
        </mesh>
        {/* Twin Under-Wing Engines */}
        <mesh position={[-2.4, -0.38, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.28, 1.4, 16]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[2.4, -0.38, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.28, 1.4, 16]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Tail Stabilizer */}
        <mesh position={[0, 1.35, 3.85]} rotation={[-0.32, 0, 0]}>
          <boxGeometry args={[0.16, 2.5, 1.6]} />
          <meshStandardMaterial color="#d4bc96" roughness={0.3} metalness={0.65} />
        </mesh>
        <mesh position={[0, 0.4, 4.1]}>
          <boxGeometry args={[3.6, 0.1, 0.75]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.65} />
        </mesh>
        {/* Wingtip Navigation Beacons */}
        <mesh position={[-6.4, -0.05, 1.4]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#fb7185" emissive="#f43f5e" emissiveIntensity={2.2} />
        </mesh>
        <mesh position={[6.4, -0.05, 1.4]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={2.2} />
        </mesh>
      </group>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Error Boundary & Scroll Hero Shell                                         */
/* -------------------------------------------------------------------------- */

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Walkthrough fallback:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="h-full w-full bg-gradient-to-b from-[#291b12] via-[#17120f] to-[#0b0d14]" />
      );
    }
    return this.props.children;
  }
}

export default function CinematicScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const lastPercentRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [percent, setPercent] = useState(0);
  const smoothScroll = useSmoothScroll();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            if (progressBarRef.current) {
              progressBarRef.current.style.height = `${self.progress * 100}%`;
            }
            const rounded = Math.round(self.progress * 100);
            if (rounded !== lastPercentRef.current) {
              lastPercentRef.current = rounded;
              setPercent(rounded);
            }
          },
        },
      });

      if (heroTitleRef.current) {
        tl.fromTo(
          heroTitleRef.current,
          { opacity: 1, y: 0 },
          { opacity: 0, y: -32, duration: 0.08, ease: "power2.in" },
          0.02
        );
      }

      if (scrollCueRef.current) {
        tl.fromTo(
          scrollCueRef.current,
          { opacity: 1, y: 0 },
          { opacity: 0, y: 12, duration: 0.06, ease: "power1.in" },
          0.015
        );
      }

      SCENE_CHAPTERS.forEach((scene, idx) => {
        const el = sceneRefs.current[idx];
        if (!el) return;

        const fadeIn = 0.025;
        const fadeOut = 0.025;

        tl.fromTo(
          el,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: fadeIn, ease: "power2.out" },
          scene.start
        );

        if (!scene.showCta) {
          tl.to(
            el,
            { opacity: 0, y: -18, duration: fadeOut, ease: "power2.in" },
            scene.end - fadeOut
          );
        }
      });
    }, container);

    return () => gsapCtx.revert();
  }, []);

  const handleReserveClick = () => {
    if (smoothScroll?.scrollTo) {
      smoothScroll.scrollTo("#booking-section");
      return;
    }
    document.getElementById("booking-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      aria-label="Ikeja Airport View 7-Scene 3D Scroll Walkthrough"
      className="relative h-[1050vh] w-full bg-[#181310] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <WebGLErrorBoundary>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [0, 2.3, 36], fov: 46, near: 0.1, far: 180 }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.12,
            }}
          >
            <HotelWalkthroughWorld progressRef={progressRef} />
          </Canvas>
        </WebGLErrorBoundary>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/35" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

        {/* Opening Brand Lockup */}
        <div
          ref={heroTitleRef}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-black/40 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-amber-200/90 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-[#C5A880]" />
            <span>{HOTEL_INFO.address}</span>
          </span>
          <h1 className="font-serif text-4xl font-semibold uppercase tracking-[0.18em] text-white drop-shadow-xl sm:text-6xl md:text-7xl">
            IKEJA AIRPORT VIEW
          </h1>
          <p className="mt-4 text-xs uppercase tracking-[0.28em] text-amber-100/80 md:text-sm">
            Hotel &amp; Apartments • {HOTEL_INFO.instagram}
          </p>
        </div>

        {/* Scroll Cue */}
        <div
          ref={scrollCueRef}
          className="pointer-events-none absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-center"
        >
          <span className="text-[10px] uppercase tracking-[0.35em] text-stone-300/80">
            Scroll to Walk Through
          </span>
          <div className="h-8 w-[1px] bg-gradient-to-b from-[#d4bc96] to-transparent" />
        </div>

        {/* 7-Scene Narrative Overlays */}
        {SCENE_CHAPTERS.map((scene, index) => (
          <div
            key={scene.id}
            ref={(el) => {
              sceneRefs.current[index] = el;
            }}
            className="pointer-events-none absolute bottom-16 left-6 right-12 max-w-md opacity-0 sm:left-10 md:bottom-20 md:left-16"
          >
            <span className="block font-mono text-[11px] uppercase tracking-[0.3em] text-amber-300">
              {scene.tag}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white drop-shadow-lg md:text-5xl">
              {scene.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85 md:text-base">
              {scene.description}
            </p>
            {scene.showCta && (
              <button
                type="button"
                onClick={handleReserveClick}
                className="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-300/15 px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200 backdrop-blur-sm transition hover:scale-105 hover:bg-amber-300 hover:text-black"
              >
                <span>Reserve Your Stay</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}

        {/* Right-Edge Scroll Progress Rail */}
        <div
          className="pointer-events-none absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 md:flex"
          aria-hidden="true"
        >
          <div className="h-36 w-[2px] overflow-hidden rounded-full bg-white/20">
            <div
              ref={progressBarRef}
              className="w-full rounded-full bg-gradient-to-b from-white via-[#d4bc96] to-[#C5A880] shadow-[0_0_12px_rgba(252,211,77,0.8)]"
              style={{ height: "0%" }}
            />
          </div>
          <span className="font-mono text-[10px] text-white/75">{percent}%</span>
        </div>
      </div>
    </section>
  );
}
