import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface AirshipModelProps {
  throttle: number;
  rudder: number;
  elevator: number;
}

export function AirshipModel({
  throttle,
  rudder,
  elevator,
}: AirshipModelProps) {
  const propellerFrontRef = useRef<THREE.Group>(null);
  const propellerRearRef = useRef<THREE.Group>(null);
  const rudderRef = useRef<THREE.Mesh>(null);
  const elevatorRef = useRef<THREE.Mesh>(null);

  const envelopeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#8B4513",
        roughness: 0.7,
        metalness: 0.1,
      }),
    [],
  );

  const stripeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#DAA520",
        roughness: 0.5,
        metalness: 0.3,
      }),
    [],
  );

  const woodMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#5D4037",
        roughness: 0.8,
        metalness: 0.1,
      }),
    [],
  );

  const brassMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#B8860B",
        roughness: 0.3,
        metalness: 0.8,
      }),
    [],
  );

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#87CEEB",
        roughness: 0.1,
        metalness: 0.2,
        transparent: true,
        opacity: 0.6,
      }),
    [],
  );

  useFrame((_, delta) => {
    const propellerSpeed = Math.abs(throttle) * 30 + 2;
    if (propellerFrontRef.current) {
      propellerFrontRef.current.rotation.x += propellerSpeed * delta;
    }
    if (propellerRearRef.current) {
      propellerRearRef.current.rotation.x += propellerSpeed * delta * 0.8;
    }

    if (rudderRef.current) {
      rudderRef.current.rotation.y = -rudder * 0.5;
    }
    if (elevatorRef.current) {
      elevatorRef.current.rotation.x = elevator * 0.4;
    }
  });

  return (
    <group>
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[2.5, 2.5, 20, 16, 1, false]} />
        <primitive object={envelopeMaterial} attach="material" />
      </mesh>

      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <sphereGeometry args={[2.5, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <primitive object={envelopeMaterial} attach="material" />
      </mesh>

      {[-6, -2, 2, 6].map((pos, i) => (
        <mesh key={i} position={[0, 0, pos]} castShadow>
          <torusGeometry args={[2.6, 0.15, 8, 32]} />
          <primitive object={brassMaterial} attach="material" />
        </mesh>
      ))}

      <mesh position={[0, 0, -10]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <coneGeometry args={[2.5, 3, 16]} />
        <primitive object={envelopeMaterial} attach="material" />
      </mesh>

      <mesh position={[0, 0, 10]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <coneGeometry args={[2.5, 3, 16]} />
        <primitive object={envelopeMaterial} attach="material" />
      </mesh>

      <mesh position={[0, -2, -1]} castShadow>
        <boxGeometry args={[3, 2, 6]} />
        <primitive object={woodMaterial} attach="material" />
      </mesh>

      <mesh position={[0, -1.2, 1.5]} castShadow>
        <boxGeometry args={[2.8, 1.2, 2.5]} />
        <primitive object={glassMaterial} attach="material" />
      </mesh>

      {[-1.2, 1.2].map((x, i) => (
        <mesh key={i} position={[x, -1, 0]} castShadow>
          <boxGeometry args={[0.1, 1.5, 5]} />
          <primitive object={brassMaterial} attach="material" />
        </mesh>
      ))}

      <group position={[0, -2.5, 0]}>
        {[-1.5, 1.5].map((x, i) => (
          <mesh
            key={i}
            position={[x, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.3, 0.3, 1, 8]} />
            <primitive object={brassMaterial} attach="material" />
          </mesh>
        ))}
      </group>

      <group ref={propellerFrontRef} position={[0, 0, 12]}>
        <mesh rotation={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 4, 8]} />
          <primitive object={brassMaterial} attach="material" />
        </mesh>
        <mesh position={[0, 0, 0.5]} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 0.4, 12]} />
          <primitive object={brassMaterial} attach="material" />
        </mesh>
      </group>

      <group ref={propellerRearRef} position={[0, 0, -12]}>
        <mesh rotation={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 3, 8]} />
          <primitive object={brassMaterial} attach="material" />
        </mesh>
      </group>

      <group position={[0, 1.5, -9]}>
        <mesh position={[0, 1, 0]} castShadow>
          <boxGeometry args={[0.1, 2, 1.5]} />
          <primitive object={woodMaterial} attach="material" />
        </mesh>
        <mesh ref={rudderRef} position={[0, 1, -0.7]} castShadow>
          <boxGeometry args={[0.08, 1.5, 0.8]} />
          <primitive object={stripeMaterial} attach="material" />
        </mesh>
      </group>

      <group position={[0, 1, -9]}>
        <mesh
          ref={elevatorRef}
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
          castShadow
        >
          <boxGeometry args={[3, 0.1, 1]} />
          <primitive object={stripeMaterial} attach="material" />
        </mesh>
      </group>

      <mesh position={[0, 2.5, -8]} castShadow>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <primitive object={brassMaterial} attach="material" />
      </mesh>
    </group>
  );
}
