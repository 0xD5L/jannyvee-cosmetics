
"use client";

import { useEffect, useMemo, useRef } from "react";
import { CanvasTexture, Group, Vector2 } from "three";
import { useFrame } from "@react-three/fiber";

interface CleanserBottleProps {
  liquidColor: string;
  accentColor: string;
  pumpKey: number;
  onPump: () => void;
}

function createLabelTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 768;

  const context = canvas.getContext("2d");

  if (!context) return null;

  context.fillStyle = "#F8F7F3";
  context.fillRect(0, 0, 512, 768);

  context.fillStyle = "#173E67";
  context.fillRect(0, 0, 512, 12);

  context.textAlign = "center";
  context.fillStyle = "#173E67";
  context.font = "600 35px Georgia";
  context.fillText("JANNYVEE", 256, 210);

  context.fillStyle = "#8C6B2F";
  context.font = "500 15px Arial";
  context.fillText("SKINCARE COLLECTION", 256, 247);

  context.fillStyle = "#1E1714";
  context.font = "600 29px Georgia";
  context.fillText("DAILY", 256, 350);
  context.fillText("CLEANSER", 256, 390);

  context.fillStyle = "#6E655D";
  context.font = "17px Arial";
  context.fillText("Gentle Facial Cleanser", 256, 445);

  context.strokeStyle = "#C9B88F";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(125, 480);
  context.lineTo(387, 480);
  context.stroke();

  context.fillStyle = "#8C6B2F";
  context.font = "15px Arial";
  context.fillText("FACIAL CARE", 256, 525);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = "srgb";
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  return texture;
}

export function CleanserBottle({
  liquidColor,
  accentColor,
  pumpKey,
}: CleanserBottleProps) {
  const root = useRef<Group>(null);
  const pump = useRef<Group>(null);
  const foam = useRef<Group>(null);

  const lastPump = useRef(pumpKey);
  const foamStart = useRef(-10);
  const pumpProgress = useRef(0);

  const labelTexture = useMemo(createLabelTexture, []);

  const profile = useMemo(
    () => [
      new Vector2(0.62, 0.12),
      new Vector2(0.68, 0.16),
      new Vector2(0.71, 0.28),
      new Vector2(0.71, 1.75),
      new Vector2(0.68, 1.92),
      new Vector2(0.57, 2.08),
      new Vector2(0.53, 2.15),
      new Vector2(0.53, 2.24),
    ],
    [],
  );

  const liquidProfile = useMemo(
    () => [
      new Vector2(0.59, 0.18),
      new Vector2(0.64, 0.25),
      new Vector2(0.64, 1.65),
      new Vector2(0.59, 1.82),
    ],
    [],
  );

  useEffect(() => {
    return () => labelTexture?.dispose();
  }, [labelTexture]);

  useFrame((state, delta) => {
    if (!root.current) return;

    root.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.8) * 0.055;

    if (pump.current) {
      if (pumpKey !== lastPump.current) {
        lastPump.current = pumpKey;
        foamStart.current = state.clock.elapsedTime;
        pumpProgress.current = 1;
      }

      pumpProgress.current = Math.max(
        0,
        pumpProgress.current - delta * 5,
      );

      pump.current.position.y = -pumpProgress.current * 0.09;
    }

    if (foam.current) {
      const elapsed = state.clock.elapsedTime - foamStart.current;
      foam.current.visible = elapsed >= 0 && elapsed < 0.8;

      if (foam.current.visible) {
        foam.current.scale.setScalar(0.7 + elapsed * 0.5);
        foam.current.position.y = 2.35 + elapsed * 0.35;
      }
    }
  });

  return (
    <group ref={root} position={[0, -0.15, 0]}>
      {/* Main frosted bottle body */}
      <mesh castShadow receiveShadow>
        <latheGeometry args={[profile, 64]} />
        <meshPhysicalMaterial
          color="#F1F2F0"
          roughness={0.2}
          metalness={0}
          transmission={0.32}
          thickness={0.45}
          transparent
          opacity={0.94}
          clearcoat={0.8}
          clearcoatRoughness={0.18}
        />
      </mesh>

      {/* Visible liquid */}
      <mesh position={[0, 0, 0]}>
        <latheGeometry args={[liquidProfile, 64]} />
        <meshPhysicalMaterial
          color={liquidColor}
          roughness={0.22}
          metalness={0}
          transmission={0.12}
          thickness={0.4}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Bottle neck */}
      <mesh position={[0, 2.18, 0]} castShadow>
        <cylinderGeometry args={[0.31, 0.38, 0.18, 48]} />
        <meshStandardMaterial
          color="#F1F0EC"
          roughness={0.28}
        />
      </mesh>

      {/* Accent collar */}
      <mesh position={[0, 2.3, 0]} castShadow>
        <cylinderGeometry args={[0.37, 0.37, 0.12, 48]} />
        <meshPhysicalMaterial
          color={accentColor}
          roughness={0.2}
          metalness={0.55}
          clearcoat={1}
        />
      </mesh>

      {/* Pump assembly */}
      <group ref={pump} position={[0, 2.38, 0]}>
        <mesh position={[0, 0.16, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.17, 0.2, 48]} />
          <meshPhysicalMaterial
            color="#F7F7F5"
            roughness={0.18}
            clearcoat={1}
          />
        </mesh>

        <mesh position={[0, 0.31, 0]} castShadow>
          <cylinderGeometry args={[0.105, 0.105, 0.16, 32]} />
          <meshStandardMaterial color="#E6E6E3" />
        </mesh>

        <mesh
          position={[0.26, 0.39, 0]}
          rotation={[0, 0, -Math.PI / 2]}
          castShadow
        >
          <cylinderGeometry args={[0.075, 0.075, 0.55, 32]} />
          <meshPhysicalMaterial
            color="#FAFAF8"
            roughness={0.16}
            clearcoat={1}
          />
        </mesh>

        <mesh position={[0.53, 0.39, 0]}>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshStandardMaterial color="#F7F7F5" />
        </mesh>
      </group>

      {/* Canvas-generated label */}
      {labelTexture && (
        <mesh position={[0, 1.1, 0.635]}>
          <planeGeometry args={[0.92, 1.18]} />
          <meshStandardMaterial
            map={labelTexture}
            transparent
            roughness={0.85}
          />
        </mesh>
      )}

      {/* Small foam burst */}
      <group ref={foam} visible={false}>
        {Array.from({ length: 9 }, (_, index) => {
          const angle = (index / 9) * Math.PI * 2;

          return (
            <mesh
              key={index}
              position={[
                Math.cos(angle) * 0.12,
                0,
                Math.sin(angle) * 0.12,
              ]}
            >
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshStandardMaterial
                color="#FFFFFF"
                roughness={0.3}
                transparent
                opacity={0.85}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
