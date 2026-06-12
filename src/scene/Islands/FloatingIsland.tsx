import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { IslandData } from "@/game/types";
import { GAME_CONFIG } from "@/game/config";

interface FloatingIslandProps {
  island: IslandData;
  isDestination?: boolean;
  isOrigin?: boolean;
  hasCargo?: boolean;
}

export function FloatingIsland({
  island,
  isDestination,
  isOrigin,
  hasCargo,
}: FloatingIslandProps) {
  const groupRef = useRef<THREE.Group>(null);
  const floatOffset = useMemo(() => Math.random() * Math.PI * 2, []);
  const beaconRef = useRef<THREE.Mesh>(null);

  const rockMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#6B4423",
        roughness: 0.9,
        metalness: 0.1,
      }),
    [],
  );

  const grassMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: island.color,
        roughness: 0.8,
        metalness: 0.0,
      }),
    [island.color],
  );

  const houseMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#8B4513",
        roughness: 0.7,
        metalness: 0.1,
      }),
    [],
  );

  const roofMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#B22222",
        roughness: 0.6,
        metalness: 0.1,
      }),
    [],
  );

  const beaconMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: isDestination ? "#FFD700" : isOrigin ? "#00FF00" : "#888888",
        transparent: true,
        opacity: 0.8,
      }),
    [isDestination, isOrigin],
  );

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        island.position.y +
        Math.sin(clock.elapsedTime * 0.5 + floatOffset) * 1.5;
      groupRef.current.rotation.y += 0.001;
    }

    if (beaconRef.current && (isDestination || isOrigin)) {
      const mat = beaconRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.5 + Math.sin(clock.elapsedTime * 3) * 0.3;
    }
  });

  const rockSegments = 12;
  const rockHeight = island.height * 0.7;
  const rockTopRadius = island.radius * 0.5;
  const rockBottomRadius = island.radius * 0.15;

  return (
    <group
      ref={groupRef}
      position={[island.position.x, island.position.y, island.position.z]}
    >
      <mesh position={[0, -rockHeight / 2, 0]} castShadow receiveShadow>
        <coneGeometry
          args={[rockTopRadius, rockHeight, rockSegments, 1, true]}
        />
        <primitive object={rockMaterial} attach="material" />
      </mesh>

      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry
          args={[
            rockTopRadius * 0.95,
            rockTopRadius,
            island.height * 0.3,
            rockSegments,
          ]}
        />
        <primitive object={grassMaterial} attach="material" />
      </mesh>

      <mesh position={[0, island.height * 0.15, 0]} receiveShadow>
        <circleGeometry args={[rockTopRadius * 0.9, rockSegments]} />
        <primitive object={grassMaterial} attach="material" />
      </mesh>

      <group
        position={[
          -island.radius * 0.2,
          island.height * 0.18,
          -island.radius * 0.1,
        ]}
      >
        <mesh position={[0, 3, 0]} castShadow>
          <boxGeometry args={[4, 6, 5]} />
          <primitive object={houseMaterial} attach="material" />
        </mesh>
        <mesh position={[0, 6.5, 0]} castShadow>
          <coneGeometry args={[3.5, 3, 4]} />
          <primitive object={roofMaterial} attach="material" />
        </mesh>
        <mesh position={[0, 2.5, 2.6]}>
          <boxGeometry args={[1.5, 2, 0.3]} />
          <meshStandardMaterial color="#2F1810" />
        </mesh>
      </group>

      <group
        position={[
          island.radius * 0.3,
          island.height * 0.18,
          island.radius * 0.2,
        ]}
      >
        <mesh position={[0, 4, 0]} castShadow>
          <cylinderGeometry args={[1.5, 2, 8, 8]} />
          <meshStandardMaterial color="#228B22" roughness={0.9} />
        </mesh>
        <mesh position={[0, 8, 0]} castShadow>
          <sphereGeometry args={[4, 8, 8]} />
          <meshStandardMaterial color="#2E7D32" roughness={0.9} />
        </mesh>
      </group>

      {isDestination && (
        <mesh ref={beaconRef} position={[0, island.height + 20, 0]}>
          <cylinderGeometry args={[2, 2, 40, 8, 1, true]} />
          <primitive object={beaconMaterial} attach="material" />
        </mesh>
      )}

      {isOrigin && hasCargo === false && (
        <mesh ref={beaconRef} position={[0, island.height + 15, 0]}>
          <cylinderGeometry args={[1.5, 1.5, 30, 8, 1, true]} />
          <primitive object={beaconMaterial} attach="material" />
        </mesh>
      )}
    </group>
  );
}
