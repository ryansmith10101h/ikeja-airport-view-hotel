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
/* Procedural Fallback Canvases & Surface Textures                            */
/* -------------------------------------------------------------------------- */

function createLabeledFallbackCanvas(
  primaryColor: string,
  accentColor: string
): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 1024, 576);
  grad.addColorStop(0, primaryColor);
  grad.addColorStop(1, accentColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 576);

  ctx.strokeStyle = "rgba(212, 188, 150, 0.35)";
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 976, 528);
  return canvas;
}

function createStoneFloorTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#241f1c";
  ctx.fillRect(0, 0, 512, 512);

  const tiles = 4;
  const size = 512 / tiles;
  for (let r = 0; r < tiles; r++) {
    for (let c = 0; c < tiles; c++) {
      const shade = 38 + ((r * 7 + c * 13) % 5) * 4;
      ctx.fillStyle = `rgb(${shade + 10}, ${shade + 5}, ${shade})`;
      ctx.fillRect(c * size + 2, r * size + 2, size - 4, size - 4);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 10);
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

  ctx.fillStyle = "#4d3524";
  ctx.fillRect(0, 0, 512, 512);

  const planks = 16;
  const h = 512 / planks;
  for (let i = 0; i < planks; i++) {
    const y = i * h;
    const shift = ((i * 29) % 13) - 6;
    ctx.fillStyle = `rgb(${86 + shift}, ${59 + Math.round(shift * 0.7)}, ${40 + Math.round(shift * 0.5)})`;
    ctx.fillRect(0, y, 512, h - 1.2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 6);
  tex.anisotropy = 8;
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

  ctx.fillStyle = "rgba(236, 234, 228, 0.85)";
  ctx.fillRect(34, 0, 10, 2048);
  ctx.fillRect(468, 0, 10, 2048);

  for (let x = 64; x <= 424; x += 48) {
    if (Math.abs(x - 256) < 28) continue;
    ctx.fillStyle = "rgba(245, 243, 238, 0.85)";
    ctx.fillRect(x, 1860, 24, 140);
  }

  for (let y = 40; y < 2048; y += 128) {
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(18, y, 5.5, 0, Math.PI * 2);
    ctx.arc(494, y, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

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
  grad.addColorStop(0, "rgba(255, 224, 178, 0.35)");
  grad.addColorStop(0.45, "rgba(212, 175, 122, 0.12)");
  grad.addColorStop(1, "rgba(24, 19, 16, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/* -------------------------------------------------------------------------- */
/* Framed 3D Real-Photo Architectural Portal Component                        */
/* -------------------------------------------------------------------------- */

function ArchitecturalPhotoPortal({
  texture,
  position,
  rotation = [0, 0, 0],
  size = [12.4, 7.0],
  fadeStartDist = 4.2,
  fadeEndDist = 1.1,
  alwaysVisible = false,
  baseOpacity = 0.98,
}: {
  texture: THREE.Texture;
  position: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number];
  fadeStartDist?: number;
  fadeEndDist?: number;
  alwaysVisible?: boolean;
  baseOpacity?: number;
}) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const photoMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const frameMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const glowMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(() => {
    if (alwaysVisible || !groupRef.current) return;
    // Camera travels toward -Z; compute forward distance from camera to this portal
    const dist = camera.position.z - position[2];
    let alpha = 1;
    if (dist < fadeStartDist) {
      alpha = THREE.MathUtils.clamp(
        (dist - fadeEndDist) / Math.max(0.1, fadeStartDist - fadeEndDist),
        0,
        1
      );
    }
    const visible = alpha > 0.02;
    groupRef.current.visible = visible;
    if (photoMatRef.current) {
      photoMatRef.current.opacity = alpha * baseOpacity;
    }
    if (frameMatRef.current) {
      frameMatRef.current.opacity = alpha;
    }
    if (glowMatRef.current) {
      glowMatRef.current.opacity = alpha;
    }
  });

  const [w, h] = size;

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Vivid Real Hotel Photograph Plane */}
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial
          ref={photoMatRef}
          map={texture}
          transparent
          opacity={baseOpacity}
          toneMapped={false}
        />
      </mesh>

      {/* Architectural Champagne-Bronze Surround Frame */}
      <mesh position={[0, h / 2 + 0.12, 0]}>
        <boxGeometry args={[w + 0.48, 0.24, 0.3]} />
        <meshStandardMaterial
          ref={frameMatRef}
          color="#c5a880"
          metalness={0.82}
          roughness={0.24}
          transparent
          opacity={1}
        />
      </mesh>
      <mesh position={[0, -h / 2 - 0.12, 0]}>
        <boxGeometry args={[w + 0.48, 0.24, 0.3]} />
        <meshStandardMaterial
          color="#c5a880"
          metalness={0.82}
          roughness={0.24}
          transparent
          opacity={1}
        />
      </mesh>
      <mesh position={[-w / 2 - 0.12, 0, 0]}>
        <boxGeometry args={[0.24, h + 0.48, 0.3]} />
        <meshStandardMaterial
          color="#b39164"
          metalness={0.82}
          roughness={0.24}
          transparent
          opacity={1}
        />
      </mesh>
      <mesh position={[w / 2 + 0.12, 0, 0]}>
        <boxGeometry args={[0.24, h + 0.48, 0.3]} />
        <meshStandardMaterial
          color="#b39164"
          metalness={0.82}
          roughness={0.24}
          transparent
          opacity={1}
        />
      </mesh>

      {/* Subtle Warm Top Accent Strip */}
      <mesh position={[0, h / 2 + 0.02, 0.16]}>
        <boxGeometry args={[w, 0.05, 0.05]} />
        <meshStandardMaterial
          ref={glowMatRef}
          color="#fde68a"
          emissive="#f59e0b"
          emissiveIntensity={1.4}
          transparent
          opacity={1}
        />
      </mesh>
    </group>
  );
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
}: {
  progressRef: React.MutableRefObject<number>;
  cameraCurve: THREE.CatmullRomCurve3;
  lookCurve: THREE.CatmullRomCurve3;
  bgColorRef: React.MutableRefObject<THREE.Color | null>;
  fogRef: React.MutableRefObject<THREE.FogExp2 | null>;
}) {
  const { camera } = useThree();
  const smoothedP = useRef(0);
  const posVec = useMemo(() => new THREE.Vector3(), []);
  const lookVec = useMemo(() => new THREE.Vector3(), []);

  const colExterior = useMemo(() => new THREE.Color("#1a1410"), []);
  const colInterior = useMemo(() => new THREE.Color("#16110e"), []);
  const colBalcony = useMemo(() => new THREE.Color("#131621"), []);
  const colRunway = useMemo(() => new THREE.Color("#090d16"), []);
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

    if (t < 0.28) {
      tempColor.lerpColors(colExterior, colInterior, t / 0.28);
    } else if (t < 0.65) {
      tempColor.lerpColors(colInterior, colBalcony, (t - 0.28) / 0.37);
    } else {
      tempColor.lerpColors(colBalcony, colRunway, (t - 0.65) / 0.35);
    }

    if (bgColorRef.current) {
      bgColorRef.current.copy(tempColor);
    }
    if (fogRef.current) {
      fogRef.current.color.copy(tempColor);
      fogRef.current.density = THREE.MathUtils.lerp(0.011, 0.008, t);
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
  const smoothed = useRef(0);

  const { cameraCurve, lookCurve } = useMemo(() => {
    const camPoints = [
      new THREE.Vector3(0, 2.2, 34.5),      // 0.00: Exterior arrival
      new THREE.Vector3(0, 2.1, 28.0),      // 0.12: Framed on Exterior photo
      new THREE.Vector3(-0.35, 1.9, 17.5),  // 0.22: Reception & Lobby
      new THREE.Vector3(0.45, 1.85, 5.8),   // 0.35: Apartment & Executive Suite
      new THREE.Vector3(-0.5, 1.8, -5.8),   // 0.50: Guest Bedrooms & Rooms
      new THREE.Vector3(0.0, 2.0, -17.0),   // 0.65: Balcony & Rooftop Lounge
      new THREE.Vector3(0.2, 2.7, -23.5),   // 0.78: Overlooking Airport View
      new THREE.Vector3(2.4, 4.3, -32.5),   // 0.90: Airport runway corridor
      new THREE.Vector3(4.2, 6.2, -40.5),   // 1.00: Aircraft take-off
    ];

    const lookPoints = [
      new THREE.Vector3(0, 2.15, 22),       // Look directly at Exterior photo portal
      new THREE.Vector3(0, 2.0, 21),        // Hold Exterior framing before dissolve
      new THREE.Vector3(0, 1.85, 10.5),     // Look directly at Lobby photo portal
      new THREE.Vector3(0, 1.85, -1.5),     // Look directly at Apartment photo portal
      new THREE.Vector3(0, 1.85, -13),      // Look directly at Bedroom/Rooms gallery
      new THREE.Vector3(0, 1.95, -26),      // Look over balcony toward Rooftop photo
      new THREE.Vector3(0, 2.4, -48),       // Look toward Airport View panorama
      new THREE.Vector3(0, 3.6, -64),       // Track aircraft acceleration
      new THREE.Vector3(0, 8.2, -84),       // Skyward take-off finish
    ];

    return {
      cameraCurve: new THREE.CatmullRomCurve3(camPoints, false, "catmullrom", 0.45),
      lookCurve: new THREE.CatmullRomCurve3(lookPoints, false, "catmullrom", 0.45),
    };
  }, []);

  const textures = useMemo(() => {
    const stoneFloor = createStoneFloorTexture();
    const woodFloor = createWoodTexture();
    const runwayTex = createRunwayTexture();
    const mist = createSoftMistTexture();

    const exteriorPhoto = loadHotelTextureWithFallback(HOTEL_IMAGES.exterior, () =>
      createLabeledFallbackCanvas("#2d2219", "#523a28")
    );
    const lobbyPhoto = loadHotelTextureWithFallback(HOTEL_IMAGES.lobby, () =>
      createLabeledFallbackCanvas("#28211c", "#4b3828")
    );
    const apartmentPhoto = loadHotelTextureWithFallback(HOTEL_IMAGES.apartment, () =>
      createLabeledFallbackCanvas("#30241b", "#5c422c")
    );
    const bedroomPhoto = loadHotelTextureWithFallback(HOTEL_IMAGES.bedroom, () =>
      createLabeledFallbackCanvas("#2a221d", "#4f3b2c")
    );
    const duluxRoomPhoto = loadHotelTextureWithFallback(HOTEL_IMAGES.duluxRoom, () =>
      createLabeledFallbackCanvas("#2c231c", "#523d2b")
    );
    const airportViewRoomPhoto = loadHotelTextureWithFallback(
      HOTEL_IMAGES.airportViewRoom,
      () => createLabeledFallbackCanvas("#252229", "#463a2e")
    );
    const conferencePhoto = loadHotelTextureWithFallback(
      HOTEL_IMAGES.conference,
      () => createLabeledFallbackCanvas("#24201c", "#473728")
    );
    const rooftopPhoto = loadHotelTextureWithFallback(HOTEL_IMAGES.rooftop, () =>
      createLabeledFallbackCanvas("#18202c", "#4c3926")
    );
    const airportViewPhoto = loadHotelTextureWithFallback(
      HOTEL_IMAGES.airportView,
      () => createLabeledFallbackCanvas("#11192a", "#4a3320")
    );

    return {
      stoneFloor,
      woodFloor,
      runwayTex,
      mist,
      exteriorPhoto,
      lobbyPhoto,
      apartmentPhoto,
      bedroomPhoto,
      duluxRoomPhoto,
      airportViewRoomPhoto,
      conferencePhoto,
      rooftopPhoto,
      airportViewPhoto,
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.stoneFloor?.dispose();
      textures.woodFloor?.dispose();
      textures.runwayTex?.dispose();
      textures.mist?.dispose();
      textures.exteriorPhoto.dispose();
      textures.lobbyPhoto.dispose();
      textures.apartmentPhoto.dispose();
      textures.bedroomPhoto.dispose();
      textures.duluxRoomPhoto.dispose();
      textures.airportViewRoomPhoto.dispose();
      textures.conferencePhoto.dispose();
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

    const mistOffset = THREE.MathUtils.smoothstep(p, 0, 0.2) * 4.8;
    if (mistLeftRef.current) mistLeftRef.current.position.x = -4.2 - mistOffset;
    if (mistRightRef.current) mistRightRef.current.position.x = 4.2 + mistOffset;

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
      <color ref={bgColorRef} attach="background" args={["#1a1410"]} />
      <fogExp2 ref={fogRef} attach="fog" args={["#1a1410", 0.011]} />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#ffd096"
          position={[0, 12, 16]}
          scale={[26, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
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

      <ambientLight intensity={0.7} color="#ffe2bd" />
      <directionalLight
        position={[14, 18, 22]}
        intensity={2.2}
        color="#ffc278"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[0, 3.8, 12]} intensity={2.0} color="#f59e0b" distance={18} />
      <pointLight position={[0, 3.8, 0]} intensity={2.0} color="#fbbf24" distance={18} />
      <pointLight position={[0, 3.6, -13]} intensity={2.0} color="#fde68a" distance={18} />

      <WalkthroughCameraRig
        progressRef={progressRef}
        cameraCurve={cameraCurve}
        lookCurve={lookCurve}
        bgColorRef={bgColorRef}
        fogRef={fogRef}
      />

      {/* ================================================================= */}
      {/* SCENE 1 (0%-14%): EXTERIOR & ENTRANCE (REAL exterior.jpg)         */}
      {/* ================================================================= */}
      {textures.mist && (
        <>
          <mesh ref={mistLeftRef} position={[-4.2, 2.3, 28]}>
            <planeGeometry args={[12, 6]} />
            <meshBasicMaterial
              map={textures.mist}
              transparent
              opacity={0.7}
              depthWrite={false}
            />
          </mesh>
          <mesh ref={mistRightRef} position={[4.2, 2.3, 27]}>
            <planeGeometry args={[12, 6]} />
            <meshBasicMaterial
              map={textures.mist}
              transparent
              opacity={0.7}
              depthWrite={false}
            />
          </mesh>
        </>
      )}

      {/* Driveway & Bollards */}
      <mesh position={[0, -1.65, 29]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 18]} />
        <meshStandardMaterial color="#1a1716" roughness={0.65} />
      </mesh>
      {[29, 25.5].map((zPos, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[-4.2, -1.15, zPos]}>
            <cylinderGeometry args={[0.08, 0.08, 0.9, 12]} />
            <meshStandardMaterial color="#38302b" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[-4.2, -0.66, zPos]}>
            <sphereGeometry args={[0.1, 10, 10]} />
            <meshStandardMaterial color="#fef3c7" emissive="#f59e0b" emissiveIntensity={1.8} />
          </mesh>
          <mesh position={[4.2, -1.15, zPos]}>
            <cylinderGeometry args={[0.08, 0.08, 0.9, 12]} />
            <meshStandardMaterial color="#38302b" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[4.2, -0.66, zPos]}>
            <sphereGeometry args={[0.1, 10, 10]} />
            <meshStandardMaterial color="#fef3c7" emissive="#f59e0b" emissiveIntensity={1.8} />
          </mesh>
        </React.Fragment>
      ))}

      <ArchitecturalPhotoPortal
        texture={textures.exteriorPhoto}
        position={[0, 2.0, 22.0]}
        size={[12.8, 7.2]}
        fadeStartDist={4.8}
        fadeEndDist={1.4}
      />

      {/* ================================================================= */}
      {/* CONTINUOUS FLOORS FOR INTERIORS (LOBBY -> SUITE -> BEDROOM)       */}
      {/* ================================================================= */}
      <mesh position={[0, -1.65, 14]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 18]} />
        <meshStandardMaterial
          map={textures.stoneFloor}
          roughness={0.35}
          metalness={0.18}
        />
      </mesh>
      <mesh position={[0, -1.63, -6.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 25]} />
        <meshStandardMaterial
          map={textures.woodFloor}
          roughness={0.45}
          metalness={0.12}
        />
      </mesh>

      {/* ================================================================= */}
      {/* SCENE 2 (14%-28%): RECEPTION & LOBBY (REAL lobby.webp + conf)     */}
      {/* ================================================================= */}
      <ArchitecturalPhotoPortal
        texture={textures.lobbyPhoto}
        position={[0, 1.9, 10.5]}
        size={[12.0, 6.75]}
        fadeStartDist={4.8}
        fadeEndDist={1.3}
      />
      {/* Angled Side Feature: Conference Centre */}
      <ArchitecturalPhotoPortal
        texture={textures.conferencePhoto}
        position={[-7.6, 1.8, 11.2]}
        rotation={[0, 0.55, 0]}
        size={[5.6, 3.15]}
        fadeStartDist={3.5}
        fadeEndDist={0.5}
      />

      {/* Subtle 3D Reception Counter Accent in Foreground */}
      <group position={[3.8, -0.9, 13.5]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.4, 1.4, 3.8]} />
          <meshStandardMaterial color="#3c2d22" roughness={0.35} metalness={0.28} />
        </mesh>
        <mesh position={[-0.72, 0.35, 0]}>
          <boxGeometry args={[0.06, 0.12, 3.4]} />
          <meshStandardMaterial color="#fde68a" emissive="#f59e0b" emissiveIntensity={1.4} />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* SCENE 3 (28%-43%): APARTMENTS & SUITES (REAL apartment.jpg)       */}
      {/* ================================================================= */}
      <ArchitecturalPhotoPortal
        texture={textures.apartmentPhoto}
        position={[0, 1.9, -1.5]}
        size={[12.0, 6.75]}
        fadeStartDist={4.8}
        fadeEndDist={1.3}
      />
      <ArchitecturalPhotoPortal
        texture={textures.airportViewRoomPhoto}
        position={[7.5, 1.8, -0.5]}
        rotation={[0, -0.55, 0]}
        size={[5.6, 3.15]}
        fadeStartDist={3.5}
        fadeEndDist={0.5}
      />

      {/* ================================================================= */}
      {/* SCENE 4 (43%-57%): GUEST BEDROOMS (REAL bedroom.jpg & dulux-room) */}
      {/* ================================================================= */}
      <ArchitecturalPhotoPortal
        texture={textures.bedroomPhoto}
        position={[0, 1.9, -13.0]}
        size={[12.0, 6.75]}
        fadeStartDist={4.8}
        fadeEndDist={1.3}
      />
      <ArchitecturalPhotoPortal
        texture={textures.duluxRoomPhoto}
        position={[-7.4, 1.8, -12.0]}
        rotation={[0, 0.55, 0]}
        size={[5.6, 3.15]}
        fadeStartDist={3.5}
        fadeEndDist={0.5}
      />

      {/* ================================================================= */}
      {/* SCENE 5 (57%-72%): BALCONY & ROOFTOP LOUNGE (REAL rooftop.jpg)    */}
      {/* ================================================================= */}
      <mesh position={[0, -1.65, -21.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 8]} />
        <meshStandardMaterial map={textures.stoneFloor} roughness={0.4} metalness={0.15} />
      </mesh>

      {/* Glass Balcony Railing & Champagne Handrail */}
      <group position={[0, -0.75, -22.2]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[10.5, 1.6, 0.1]} />
          <meshPhysicalMaterial
            color="#d8e6f3"
            transparent
            opacity={0.28}
            roughness={0.08}
            transmission={0.6}
          />
        </mesh>
        <mesh position={[0, 0.85, 0]}>
          <boxGeometry args={[10.6, 0.1, 0.16]} />
          <meshStandardMaterial color="#d4bc96" metalness={0.85} roughness={0.22} />
        </mesh>
      </group>

      <ArchitecturalPhotoPortal
        texture={textures.rooftopPhoto}
        position={[0, 2.0, -26.5]}
        size={[12.8, 7.2]}
        fadeStartDist={4.8}
        fadeEndDist={1.2}
      />

      {/* ================================================================= */}
      {/* SCENE 6 & 7 (72%-100%): AIRPORT VIEW, RUNWAY & TAKE-OFF           */}
      {/* ================================================================= */}
      {/* Panoramic Real Airport View Horizon (Always Visible in Finale) */}
      <ArchitecturalPhotoPortal
        texture={textures.airportViewPhoto}
        position={[0, 7.2, -78]}
        size={[36, 20.25]}
        alwaysVisible
        baseOpacity={0.9}
      />

      {/* Airport Control Tower Silhouette */}
      <group position={[-15, -1.8, -52]}>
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
      <mesh position={[0, -1.9, -56]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 62]} />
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
            <meshStandardMaterial color="#fef3c7" emissive="#f59e0b" emissiveIntensity={1.8} />
          </mesh>
          <mesh position={[7.3, -1.78, zPos]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshStandardMaterial color="#fef3c7" emissive="#f59e0b" emissiveIntensity={1.8} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Sculpted Aircraft Performing Roll & Take-Off Climb */}
      <group ref={aircraftRef} position={[0, -0.75, -45]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.52, 0.58, 9.2, 22]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.22} metalness={0.75} />
        </mesh>
        <mesh position={[0, 0, -5.3]} rotation={[-Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.52, 1.5, 22]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.75} />
        </mesh>
        <mesh position={[0, 0.25, -4.4]}>
          <boxGeometry args={[0.64, 0.22, 0.7]} />
          <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.9} />
        </mesh>
        <mesh position={[-3.3, -0.08, 0.5]} rotation={[0, 0.28, 0]} castShadow>
          <boxGeometry args={[6.6, 0.12, 1.6]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.68} />
        </mesh>
        <mesh position={[3.3, -0.08, 0.5]} rotation={[0, -0.28, 0]} castShadow>
          <boxGeometry args={[6.6, 0.12, 1.6]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.68} />
        </mesh>
        <mesh position={[-2.4, -0.38, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.28, 1.4, 16]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[2.4, -0.38, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.28, 1.4, 16]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.35, 3.85]} rotation={[-0.32, 0, 0]}>
          <boxGeometry args={[0.16, 2.5, 1.6]} />
          <meshStandardMaterial color="#d4bc96" roughness={0.3} metalness={0.65} />
        </mesh>
        <mesh position={[0, 0.4, 4.1]}>
          <boxGeometry args={[3.6, 0.1, 0.75]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.65} />
        </mesh>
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
      className="relative h-[1050vh] w-full bg-[#1a1410] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <WebGLErrorBoundary>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [0, 2.2, 34.5], fov: 46, near: 0.1, far: 180 }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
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
