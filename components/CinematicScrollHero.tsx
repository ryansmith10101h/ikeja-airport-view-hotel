"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, MapPin } from "lucide-react";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface Chapter {
  id: string;
  tag: string;
  title: string;
  description: string;
  start: number;
  end: number;
  keepVisibleAtEnd?: boolean;
}

const CHAPTERS: Chapter[] = [
  {
    id: "suites",
    tag: "01 / SANCTUARY",
    title: "Executive Suites",
    description:
      "Warm sunset-lit rooms and serviced suites crafted for restful layovers and executive stays, minutes from Murtala Muhammed International Airport.",
    start: 0.25,
    end: 0.45,
  },
  {
    id: "dining",
    tag: "02 / GASTRONOMY",
    title: "Skyline Dining",
    description:
      "Curated Nigerian and international cuisine served at our on-site restaurant and 7th-floor rooftop lounge overlooking the city lights and local airport.",
    start: 0.5,
    end: 0.72,
  },
  {
    id: "aviation",
    tag: "03 / CONNECTIVITY",
    title: "Runway Proximity",
    description:
      "About 1 km from the local airport and 3 km from Murtala Muhammed International Airport, with airport shuttle transfers on request and seamless transit.",
    start: 0.78,
    end: 1.0,
    keepVisibleAtEnd: true,
  },
];

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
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
  grad.addColorStop(0, "rgba(255, 224, 178, 0.42)");
  grad.addColorStop(0.4, "rgba(212, 175, 122, 0.18)");
  grad.addColorStop(1, "rgba(20, 17, 15, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function ScrollCameraRig({
  progressRef,
  bgColorRef,
  fogRef,
  keyLightRef,
}: {
  progressRef: React.MutableRefObject<number>;
  bgColorRef: React.MutableRefObject<THREE.Color | null>;
  fogRef: React.MutableRefObject<THREE.FogExp2 | null>;
  keyLightRef: React.MutableRefObject<THREE.DirectionalLight | null>;
}) {
  const { camera } = useThree();
  const smoothedProgress = useRef(0);

  const colorArrival = useMemo(() => new THREE.Color("#1d1510"), []);
  const colorSuite = useMemo(() => new THREE.Color("#19130f"), []);
  const colorLounge = useMemo(() => new THREE.Color("#12131c"), []);
  const colorRunway = useMemo(() => new THREE.Color("#090d16"), []);
  const tempColor = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    // Strictly follows user scroll progress; stops cleanly when scrolling stops
    smoothedProgress.current = THREE.MathUtils.lerp(
      smoothedProgress.current,
      progressRef.current,
      0.12
    );

    const p = smoothedProgress.current;

    // Z-axis travel from z = 25 (Arrival clouds) -> z = -31 (Runway horizon)
    camera.position.z = THREE.MathUtils.lerp(25, -31, p);

    // Subtle choreographed lateral & elevation path per chapter
    const lateralSweep =
      Math.sin(p * Math.PI * 2) * 1.1 +
      THREE.MathUtils.smoothstep(p, 0.45, 0.72) * 1.15 -
      THREE.MathUtils.smoothstep(p, 0.72, 0.95) * 1.15;
    camera.position.x = lateralSweep;

    const elevation =
      THREE.MathUtils.lerp(2.6, 1.35, THREE.MathUtils.smoothstep(p, 0, 0.45)) +
      THREE.MathUtils.smoothstep(p, 0.45, 0.68) * 1.5 -
      THREE.MathUtils.smoothstep(p, 0.72, 1.0) * 1.25;
    camera.position.y = elevation;

    const lookAtY =
      THREE.MathUtils.lerp(1.4, 0.9, p) +
      THREE.MathUtils.smoothstep(p, 0.5, 0.72) * 0.4;
    camera.lookAt(lateralSweep * 0.25, lookAtY, camera.position.z - 12);

    // Shift atmosphere color & fog smoothly across chapters
    if (p < 0.35) {
      tempColor.lerpColors(colorArrival, colorSuite, p / 0.35);
    } else if (p < 0.68) {
      tempColor.lerpColors(colorSuite, colorLounge, (p - 0.35) / 0.33);
    } else {
      tempColor.lerpColors(colorLounge, colorRunway, (p - 0.68) / 0.32);
    }

    if (bgColorRef.current) {
      bgColorRef.current.copy(tempColor);
    }
    if (fogRef.current) {
      fogRef.current.color.copy(tempColor);
      fogRef.current.density = THREE.MathUtils.lerp(0.032, 0.022, p);
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(2.4, 1.5, p);
    }
  });

  return null;
}

function Hotel3DWorld({
  progressRef,
}: {
  progressRef: React.MutableRefObject<number>;
}) {
  const worldGroupRef = useRef<THREE.Group>(null);
  const cloudsLeftRef = useRef<THREE.Group>(null);
  const cloudsRightRef = useRef<THREE.Group>(null);
  const aircraftRef = useRef<THREE.Group>(null);
  const bgColorRef = useRef<THREE.Color | null>(null);
  const fogRef = useRef<THREE.FogExp2 | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const smoothed = useRef(0);

  const mistTexture = useMemo(() => createSoftMistTexture(), []);

  useEffect(() => {
    return () => {
      mistTexture?.dispose();
    };
  }, [mistTexture]);

  useFrame(() => {
    smoothed.current = THREE.MathUtils.lerp(
      smoothed.current,
      progressRef.current,
      0.12
    );
    const p = smoothed.current;

    // Subtle scroll-linked horizon roll
    if (worldGroupRef.current) {
      worldGroupRef.current.rotation.z = Math.sin(p * Math.PI) * 0.018;
    }

    // Golden-hour clouds part gently as user scrolls through intro (0 -> 0.28)
    const cloudSpread = THREE.MathUtils.smoothstep(p, 0, 0.28) * 3.8;
    if (cloudsLeftRef.current) {
      cloudsLeftRef.current.position.x = -cloudSpread;
    }
    if (cloudsRightRef.current) {
      cloudsRightRef.current.position.x = cloudSpread;
    }

    // Executive jet advances slightly along runway horizon during 0.74 -> 1.0
    if (aircraftRef.current) {
      const flightT = THREE.MathUtils.smoothstep(p, 0.74, 1.0);
      aircraftRef.current.position.z = THREE.MathUtils.lerp(-34, -40, flightT);
      aircraftRef.current.position.y = THREE.MathUtils.lerp(0.55, 1.85, flightT);
      aircraftRef.current.rotation.x = THREE.MathUtils.lerp(0.02, 0.14, flightT);
    }
  });

  const windowFloors = useMemo(() => [0.8, 2.0, 3.2, 4.4, 5.6, 6.8], []);
  const runwayLights = useMemo(
    () => Array.from({ length: 12 }, (_, i) => -21 - i * 2.2),
    []
  );

  return (
    <>
      <color ref={bgColorRef} attach="background" args={["#1d1510"]} />
      <fogExp2 ref={fogRef} attach="fog" args={["#1d1510", 0.03]} />

      <ambientLight intensity={0.6} color="#ffe0b2" />
      <directionalLight
        ref={keyLightRef}
        position={[10, 14, 14]}
        intensity={2.4}
        color="#ffbe73"
      />
      <pointLight position={[0, 3.2, 2.5]} intensity={1.8} color="#f59e0b" distance={14} />
      <pointLight position={[1.5, 3.6, -11]} intensity={2.0} color="#fbbf24" distance={16} />
      <pointLight position={[0, 2.5, -30]} intensity={1.4} color="#60a5fa" distance={22} />

      <ScrollCameraRig
        progressRef={progressRef}
        bgColorRef={bgColorRef}
        fogRef={fogRef}
        keyLightRef={keyLightRef}
      />

      <group ref={worldGroupRef}>
        {/* ============================================================= */}
        {/* ZONE 1 (0%-20%): GOLDEN-HOUR CLOUDS & HOTEL SILHOUETTE        */}
        {/* ============================================================= */}
        {mistTexture && (
          <>
            <group ref={cloudsLeftRef}>
              <mesh position={[-3.2, 2.6, 20]}>
                <planeGeometry args={[10, 5.5]} />
                <meshBasicMaterial
                  map={mistTexture}
                  transparent
                  opacity={0.75}
                  depthWrite={false}
                />
              </mesh>
              <mesh position={[-4.5, 1.8, 16]}>
                <planeGeometry args={[11, 6]} />
                <meshBasicMaterial
                  map={mistTexture}
                  transparent
                  opacity={0.6}
                  depthWrite={false}
                />
              </mesh>
            </group>

            <group ref={cloudsRightRef}>
              <mesh position={[3.4, 2.8, 19]}>
                <planeGeometry args={[10, 5.5]} />
                <meshBasicMaterial
                  map={mistTexture}
                  transparent
                  opacity={0.75}
                  depthWrite={false}
                />
              </mesh>
              <mesh position={[4.2, 1.6, 15]}>
                <planeGeometry args={[12, 6]} />
                <meshBasicMaterial
                  map={mistTexture}
                  transparent
                  opacity={0.55}
                  depthWrite={false}
                />
              </mesh>
            </group>
          </>
        )}

        {/* Hotel Architectural Exterior Tower (Framing the Glass Portal) */}
        <group position={[0, 0, 10]}>
          {/* Left & Right Architectural Wings */}
          <mesh position={[-5.4, 3.2, 0]}>
            <boxGeometry args={[4.4, 8.8, 2.6]} />
            <meshStandardMaterial color="#2a221d" roughness={0.4} metalness={0.5} />
          </mesh>
          <mesh position={[5.4, 3.2, 0]}>
            <boxGeometry args={[4.4, 8.8, 2.6]} />
            <meshStandardMaterial color="#2a221d" roughness={0.4} metalness={0.5} />
          </mesh>

          {/* Upper Crown Connecting Bridge (7th Floor Silhouette) */}
          <mesh position={[0, 6.7, 0]}>
            <boxGeometry args={[15.2, 1.4, 2.6]} />
            <meshStandardMaterial color="#382c24" roughness={0.3} metalness={0.65} />
          </mesh>

          {/* Warm Illuminated Facade Window Strips */}
          {windowFloors.map((y, idx) => (
            <React.Fragment key={idx}>
              <mesh position={[-5.4, y, 1.32]}>
                <boxGeometry args={[3.4, 0.14, 0.05]} />
                <meshStandardMaterial
                  color="#fbbf24"
                  emissive="#f59e0b"
                  emissiveIntensity={0.95}
                />
              </mesh>
              <mesh position={[5.4, y, 1.32]}>
                <boxGeometry args={[3.4, 0.14, 0.05]} />
                <meshStandardMaterial
                  color="#fbbf24"
                  emissive="#f59e0b"
                  emissiveIntensity={0.95}
                />
              </mesh>
            </React.Fragment>
          ))}

          {/* Glass Curtain Portal & Champagne Mullions (Camera flies through) */}
          <mesh position={[0, 2.6, 0.8]}>
            <planeGeometry args={[6.4, 6.6]} />
            <meshPhysicalMaterial
              color="#d4bc96"
              transparent
              opacity={0.14}
              roughness={0.1}
              metalness={0.2}
            />
          </mesh>
          <mesh position={[-3.2, 2.6, 0.85]}>
            <boxGeometry args={[0.14, 6.8, 0.22]} />
            <meshStandardMaterial color="#c5a880" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[3.2, 2.6, 0.85]}>
            <boxGeometry args={[0.14, 6.8, 0.22]} />
            <meshStandardMaterial color="#c5a880" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 5.9, 0.85]}>
            <boxGeometry args={[6.6, 0.16, 0.22]} />
            <meshStandardMaterial color="#c5a880" metalness={0.8} roughness={0.25} />
          </mesh>

          {/* Distant Ikeja Skyline Silhouettes */}
          <mesh position={[-12, 2.4, -2]}>
            <boxGeometry args={[3.5, 6.4, 3]} />
            <meshStandardMaterial color="#181414" roughness={0.7} />
          </mesh>
          <mesh position={[12.5, 3.0, -3]}>
            <boxGeometry args={[4, 7.5, 3]} />
            <meshStandardMaterial color="#181414" roughness={0.7} />
          </mesh>
        </group>

        {/* ============================================================= */}
        {/* ZONE 2 (25%-45%): EXECUTIVE SUITE INTERIOR                    */}
        {/* ============================================================= */}
        <group position={[0, 0, 1.5]}>
          {/* Warm Timber Floor & Ceiling */}
          <mesh position={[0, -0.4, 0]}>
            <boxGeometry args={[11, 0.2, 9]} />
            <meshStandardMaterial color="#2e221a" roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh position={[0, 4.8, 0]}>
            <boxGeometry args={[11, 0.25, 9]} />
            <meshStandardMaterial color="#201915" roughness={0.5} />
          </mesh>

          {/* Architectural Side Timber & Marble Walls */}
          <mesh position={[-5.2, 2.2, 0]}>
            <boxGeometry args={[0.3, 5.2, 9]} />
            <meshStandardMaterial color="#3c2d22" roughness={0.4} metalness={0.25} />
          </mesh>
          <mesh position={[5.2, 2.2, 0]}>
            <boxGeometry args={[0.3, 5.2, 9]} />
            <meshStandardMaterial color="#3c2d22" roughness={0.4} metalness={0.25} />
          </mesh>

          {/* Luxury Suite Platform Bed & Backlit Headboard (Left-Center) */}
          <mesh position={[-2.4, 0.1, 0.4]}>
            <boxGeometry args={[3.2, 0.7, 3.4]} />
            <meshStandardMaterial color="#e8dccb" roughness={0.65} />
          </mesh>
          <mesh position={[-3.95, 1.15, 0.4]}>
            <boxGeometry args={[0.18, 2.2, 3.6]} />
            <meshStandardMaterial color="#5c4330" roughness={0.3} metalness={0.35} />
          </mesh>
          {/* Warm Backlit Headboard Strip */}
          <mesh position={[-3.82, 1.8, 0.4]}>
            <boxGeometry args={[0.05, 0.08, 3.4]} />
            <meshStandardMaterial
              color="#fde68a"
              emissive="#f59e0b"
              emissiveIntensity={1.4}
            />
          </mesh>

          {/* Executive Desk & Lounge Chair (Right Side) */}
          <mesh position={[3.1, 0.45, -0.5]}>
            <boxGeometry args={[1.6, 0.12, 2.8]} />
            <meshStandardMaterial color="#6b4e38" roughness={0.25} metalness={0.3} />
          </mesh>
          <mesh position={[2.6, 0.05, -0.5]}>
            <boxGeometry args={[0.8, 0.55, 0.8]} />
            <meshStandardMaterial color="#c5a880" roughness={0.5} />
          </mesh>

          {/* Glowing Warm Pendant Lamps */}
          <mesh position={[-2.2, 3.4, -0.8]}>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fbbf24"
              emissiveIntensity={1.8}
            />
          </mesh>
          <mesh position={[2.8, 3.4, -0.8]}>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fbbf24"
              emissiveIntensity={1.8}
            />
          </mesh>
        </group>

        {/* ============================================================= */}
        {/* ZONE 3 (50%-72%): SKYLINE DINING & 7TH FLOOR ROOFTOP LOUNGE   */}
        {/* ============================================================= */}
        <group position={[0, 0.4, -11]}>
          {/* Elevated Terrace Deck */}
          <mesh position={[0, -0.35, 0]}>
            <boxGeometry args={[14, 0.3, 11]} />
            <meshStandardMaterial color="#1f232e" roughness={0.3} metalness={0.4} />
          </mesh>

          {/* Champagne Architectural Pergola Canopy Ribs */}
          {[-3.5, -1.2, 1.2, 3.5].map((zOff, idx) => (
            <mesh key={idx} position={[0, 4.2, zOff]}>
              <boxGeometry args={[12.5, 0.16, 0.24]} />
              <meshStandardMaterial color="#b39164" metalness={0.75} roughness={0.25} />
            </mesh>
          ))}

          {/* Glass Balustrade Railing */}
          <mesh position={[0, 0.5, -5.3]}>
            <boxGeometry args={[13.8, 1.1, 0.08]} />
            <meshPhysicalMaterial
              color="#93c5fd"
              transparent
              opacity={0.18}
              roughness={0.1}
            />
          </mesh>
          <mesh position={[0, 1.08, -5.3]}>
            <boxGeometry args={[14, 0.08, 0.12]} />
            <meshStandardMaterial color="#d4bc96" metalness={0.85} roughness={0.2} />
          </mesh>

          {/* Illuminated Lounge Bar Counter (Right) */}
          <mesh position={[3.6, 0.45, 0.5]}>
            <boxGeometry args={[2.2, 1.1, 4.6]} />
            <meshStandardMaterial color="#2d241e" roughness={0.3} metalness={0.4} />
          </mesh>
          <mesh position={[2.48, 0.72, 0.5]}>
            <boxGeometry args={[0.06, 0.08, 4.4]} />
            <meshStandardMaterial
              color="#fde68a"
              emissive="#f59e0b"
              emissiveIntensity={1.6}
            />
          </mesh>

          {/* Rooftop Dining Tables with Warm Tabletop Glow (Left) */}
          {[-1.8, 1.6].map((zPos, idx) => (
            <group key={idx} position={[-3.2, 0, zPos]}>
              <mesh position={[0, 0.45, 0]}>
                <cylinderGeometry args={[0.75, 0.75, 0.08, 24]} />
                <meshStandardMaterial color="#3b2f28" roughness={0.25} metalness={0.35} />
              </mesh>
              <mesh position={[0, 0.15, 0]}>
                <cylinderGeometry args={[0.1, 0.25, 0.6, 16]} />
                <meshStandardMaterial color="#c5a880" metalness={0.7} roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.58, 0]}>
                <sphereGeometry args={[0.09, 12, 12]} />
                <meshStandardMaterial
                  color="#fef3c7"
                  emissive="#fbbf24"
                  emissiveIntensity={2.0}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* ============================================================= */}
        {/* ZONE 4 (78%-100%): EVENING RUNWAY & AIRCRAFT HORIZON          */}
        {/* ============================================================= */}
        <group position={[0, -0.6, 0]}>
          {/* Dusk Tarmac Runway Deck */}
          <mesh position={[0, 0, -32]}>
            <boxGeometry args={[18, 0.35, 28]} />
            <meshStandardMaterial color="#141821" roughness={0.55} metalness={0.35} />
          </mesh>

          {/* Outer Runway Edge Stripes */}
          <mesh position={[-6.8, 0.2, -32]}>
            <boxGeometry args={[0.25, 0.04, 27]} />
            <meshStandardMaterial color="#cbd5e1" emissive="#94a3b8" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[6.8, 0.2, -32]}>
            <boxGeometry args={[0.25, 0.04, 27]} />
            <meshStandardMaterial color="#cbd5e1" emissive="#94a3b8" emissiveIntensity={0.4} />
          </mesh>

          {/* Glowing Runway Centerline Strip & Beacons */}
          <mesh position={[0, 0.2, -32]}>
            <boxGeometry args={[0.3, 0.04, 26]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={0.95}
            />
          </mesh>

          {runwayLights.map((zPos, idx) => (
            <React.Fragment key={idx}>
              <mesh position={[-6.5, 0.28, zPos]}>
                <sphereGeometry args={[0.1, 8, 8]} />
                <meshStandardMaterial
                  color="#fef3c7"
                  emissive="#f59e0b"
                  emissiveIntensity={1.8}
                />
              </mesh>
              <mesh position={[6.5, 0.28, zPos]}>
                <sphereGeometry args={[0.1, 8, 8]} />
                <meshStandardMaterial
                  color="#fef3c7"
                  emissive="#f59e0b"
                  emissiveIntensity={1.8}
                />
              </mesh>
            </React.Fragment>
          ))}

          {/* Distant Golden Dusk Horizon Glow Bar */}
          <mesh position={[0, 1.4, -52]}>
            <planeGeometry args={[48, 4.5]} />
            <meshBasicMaterial color="#d49b54" transparent opacity={0.22} />
          </mesh>
        </group>

        {/* Stylized Executive Jet Motif Taking Flight at Dusk Horizon */}
        <group ref={aircraftRef} position={[0, 0.55, -34]}>
          {/* Fuselage */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.28, 0.36, 4.6, 18]} />
            <meshStandardMaterial color="#e7e5e4" metalness={0.75} roughness={0.22} />
          </mesh>
          {/* Nose Cone */}
          <mesh position={[0, 0, -2.65]} rotation={[-Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.28, 0.85, 18]} />
            <meshStandardMaterial color="#f5f5f4" metalness={0.75} roughness={0.2} />
          </mesh>
          {/* Swept Main Wings */}
          <mesh position={[-1.9, -0.05, 0.3]} rotation={[0, 0.32, 0]}>
            <boxGeometry args={[3.8, 0.08, 0.9]} />
            <meshStandardMaterial color="#d4bc96" metalness={0.8} roughness={0.22} />
          </mesh>
          <mesh position={[1.9, -0.05, 0.3]} rotation={[0, -0.32, 0]}>
            <boxGeometry args={[3.8, 0.08, 0.9]} />
            <meshStandardMaterial color="#d4bc96" metalness={0.8} roughness={0.22} />
          </mesh>
          {/* Vertical Tail Stabilizer */}
          <mesh position={[0, 0.68, 1.85]} rotation={[-0.35, 0, 0]}>
            <boxGeometry args={[0.1, 1.3, 0.85]} />
            <meshStandardMaterial color="#c5a880" metalness={0.75} roughness={0.25} />
          </mesh>
          {/* Horizontal Tail Stabilizers */}
          <mesh position={[0, 0.28, 2.0]}>
            <boxGeometry args={[2.1, 0.06, 0.45]} />
            <meshStandardMaterial color="#d4bc96" metalness={0.75} roughness={0.25} />
          </mesh>
          {/* Wingtip Navigation Beacons */}
          <mesh position={[-3.65, -0.02, 0.88]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color="#fb7185" emissive="#f43f5e" emissiveIntensity={2.2} />
          </mesh>
          <mesh position={[3.65, -0.02, 0.88]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={2.2} />
          </mesh>
        </group>
      </group>
    </>
  );
}

export default function CinematicScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [percent, setPercent] = useState(0);

  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            setPercent(Math.round(self.progress * 100));
            if (progressBarRef.current) {
              progressBarRef.current.style.height = `${self.progress * 100}%`;
            }
          },
        },
      });

      // Intro Title Lockup Fade Out (0% -> 20%)
      if (heroTitleRef.current) {
        tl.fromTo(
          heroTitleRef.current,
          { opacity: 1, y: 0, scale: 1 },
          { opacity: 0, y: -36, scale: 1.04, duration: 0.17, ease: "power2.in" },
          0.03
        );
      }

      if (scrollCueRef.current) {
        tl.fromTo(
          scrollCueRef.current,
          { opacity: 1, y: 0 },
          { opacity: 0, y: 12, duration: 0.08, ease: "power1.in" },
          0.02
        );
      }

      // Choreographed Narrative Chapters (01, 02, 03)
      CHAPTERS.forEach((chapter, idx) => {
        const el = chapterRefs.current[idx];
        if (!el) return;

        tl.fromTo(
          el,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.06, ease: "power2.out" },
          chapter.start
        );

        if (!chapter.keepVisibleAtEnd) {
          tl.to(
            el,
            { opacity: 0, y: -20, duration: 0.05, ease: "power2.in" },
            chapter.end - 0.05
          );
        }
      });
    }, container);

    return () => gsapCtx.revert();
  }, []);

  const handleReserveClick = () => {
    scrollTo("#booking-section");
  };

  return (
    <section
      ref={containerRef}
      aria-label="Ikeja Airport View 3D Scroll Showcase"
      className="relative h-[500vh] w-full bg-[#14110f] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <WebGLErrorBoundary
          fallback={
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,188,150,0.22),_#14110f_65%)]" />
          }
        >
          <Canvas
            dpr={[1, 2]}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.12,
            }}
            camera={{ position: [0, 2.6, 25], fov: 46, near: 0.1, far: 140 }}
          >
            <Hotel3DWorld progressRef={progressRef} />
          </Canvas>
        </WebGLErrorBoundary>

        {/* Editorial Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/45" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-transparent" />

        {/* 0% - 20% Intro Lockup */}
        <div
          ref={heroTitleRef}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C5A880]/30 bg-[#14110f]/70 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-[#d4bc96] backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#C5A880]" />
            <span>6 Olaide Tomori Street • Ikeja, Lagos</span>
          </div>

          <h1 className="font-serif text-4xl font-semibold uppercase tracking-[0.18em] text-white drop-shadow-2xl sm:text-6xl md:text-7xl lg:text-8xl">
            IKEJA AIRPORT VIEW
          </h1>

          <p className="mt-4 text-xs font-medium uppercase tracking-[0.32em] text-[#e8d7be]/90 sm:text-sm">
            Where Lagos Takes Flight
          </p>
        </div>

        {/* Scroll Cue */}
        <div
          ref={scrollCueRef}
          className="pointer-events-none absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-center"
        >
          <span className="text-[10px] uppercase tracking-[0.35em] text-stone-300/80">
            Scroll to Explore
          </span>
          <div className="h-8 w-[1px] bg-gradient-to-b from-[#d4bc96] to-transparent" />
        </div>

        {/* Scroll-Synced Chapter Overlays */}
        {CHAPTERS.map((chapter, index) => (
          <div
            key={chapter.id}
            ref={(el) => {
              chapterRefs.current[index] = el;
            }}
            className="pointer-events-none absolute bottom-16 left-6 right-12 max-w-lg opacity-0 sm:left-10 md:bottom-20 md:left-16"
          >
            <span className="block font-mono text-[11px] uppercase tracking-[0.3em] text-[#d4bc96]">
              {chapter.tag}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">
              {chapter.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-200/85 md:text-base">
              {chapter.description}
            </p>
            {chapter.id === "aviation" && (
              <button
                type="button"
                onClick={handleReserveClick}
                className="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full border border-[#d4bc96]/70 bg-[#C5A880]/15 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#e8d7be] backdrop-blur-md transition hover:scale-105 hover:bg-[#d4bc96] hover:text-[#12161f]"
              >
                <span>Reserve Your Stay</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}

        {/* Right-Edge Vertical Scroll Progress Indicator */}
        <div
          className="pointer-events-none absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 md:flex"
          aria-hidden="true"
        >
          <div className="h-36 w-[2px] overflow-hidden rounded-full bg-white/20">
            <div
              ref={progressBarRef}
              className="w-full rounded-full bg-gradient-to-b from-white via-[#d4bc96] to-[#C5A880] shadow-[0_0_12px_rgba(212,188,150,0.85)]"
              style={{ height: "0%" }}
            />
          </div>
          <span className="font-mono text-[10px] tracking-widest text-[#d4bc96]/80">
            {percent}%
          </span>
        </div>
      </div>
    </section>
  );
}
