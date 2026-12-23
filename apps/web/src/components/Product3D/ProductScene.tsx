
"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  PerspectiveCamera,
} from "@react-three/drei";
import { Group } from "three";
import { CleanserBottle } from "./CleanserBottle";

interface ProductSceneProps {
  liquidColor: string;
  accentColor: string;
  pumpKey: number;
  reducedMotion: boolean;
  onLoaded: () => void;
}

function RotatingProduct({
  liquidColor,
  accentColor,
  pumpKey,
  reducedMotion,
}: ProductSceneProps) {
  const group = useRef<Group>(null);
  const rotationVelocity = useRef(0);
  const targetRotation = useRef(0);
  const pointerTilt = useRef(0);

  useFrame((state, delta) => {
    if (!group.current) return;

    if (!reducedMotion) {
      group.current.rotation.y += rotationVelocity.current * delta;

      rotationVelocity.current *= Math.pow(0.94, delta * 60);

      group.current.rotation.y +=
        (targetRotation.current - group.current.rotation.y) *
        Math.min(1, delta * 3);

      group.current.rotation.x +=
        (pointerTilt.current - group.current.rotation.x) *
        Math.min(1, delta * 4);

      group.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.8) * 0.025;
    }
  });

  return (
    <group
      ref={group}
      onPointerDown={(event) => {
        event.stopPropagation();
        rotationVelocity.current = 0;
      }}
      onPointerMove={(event) => {
        if (event.buttons > 0) {
          rotationVelocity.current = event.movementX * 0.008;
        }

        pointerTilt.current = Math.max(
          -0.12,
          Math.min(0.12, event.point.y * 0.035),
        );
      }}
      onPointerLeave={() => {
        pointerTilt.current = 0;
      }}
    >
      <CleanserBottle
        liquidColor={liquidColor}
        accentColor={accentColor}
        pumpKey={pumpKey}
        onPump={() => undefined}
      />
    </group>
  );
}

export function ProductScene({
  liquidColor,
  accentColor,
  pumpKey,
  reducedMotion,
  onLoaded,
}: ProductSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
        stencil: false,
        depth: true,
      }}
      camera={{ position: [0, 1.5, 5.7], fov: 35 }}
      onCreated={() => onLoaded()}
      style={{
        background: "transparent",
        touchAction: "pan-y",
      }}
    >
      <PerspectiveCamera makeDefault position={[0, 1.5, 5.7]} />

      <ambientLight intensity={0.9} />

      <directionalLight
        position={[4, 6, 5]}
        intensity={2.1}
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />

      <directionalLight
        position={[-4, 2, -3]}
        intensity={1.2}
        color="#DDEBFF"
      />

      <Suspense fallback={null}>
        <Environment resolution={128}>
          <Lightformer
            form="rect"
            intensity={2}
            position={[0, 4, 3]}
            scale={[5, 2, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            position={[-4, 1, 1]}
            scale={[2, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            position={[4, 1, -2]}
            scale={[2, 4, 1]}
          />
        </Environment>
      </Suspense>

      <RotatingProduct
        liquidColor={liquidColor}
        accentColor={accentColor}
        pumpKey={pumpKey}
        reducedMotion={reducedMotion}
        onLoaded={onLoaded}
      />

      <ContactShadows
        position={[0, -1.35, 0]}
        opacity={0.28}
        scale={4}
        blur={2.5}
        far={3}
        resolution={256}
      />
    </Canvas>
  );
}