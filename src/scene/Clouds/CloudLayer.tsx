import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CloudLayerProps {
  count?: number;
  height?: number;
  spread?: number;
}

export function CloudLayer({
  count = 30,
  height = 100,
  spread = 500,
}: CloudLayerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const cloudData = useMemo(() => {
    const data: {
      x: number;
      z: number;
      scale: number;
      speed: number;
      offset: number;
    }[] = [];
    for (let i = 0; i < count; i++) {
      data.push({
        x: (Math.random() - 0.5) * spread * 2,
        z: (Math.random() - 0.5) * spread * 2,
        scale: 3 + Math.random() * 8,
        speed: 0.5 + Math.random() * 1.5,
        offset: Math.random() * Math.PI * 2,
      });
    }
    return data;
  }, [count, spread]);

  useFrame(({ clock }) => {
    if (!cloudsRef.current) return;

    for (let i = 0; i < count; i++) {
      const data = cloudData[i];
      const t = clock.elapsedTime * 0.1 + data.offset;

      const x = data.x + Math.sin(t * 0.3) * 20;
      const z = data.z + Math.cos(t * 0.2) * 15;
      const y = height + Math.sin(t + data.offset) * 5;

      dummy.position.set(x, y, z);
      dummy.scale.setScalar(data.scale);
      dummy.updateMatrix();
      cloudsRef.current.setMatrixAt(i, dummy.matrix);
    }

    cloudsRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={cloudsRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.85}
          roughness={1}
          metalness={0}
        />
      </instancedMesh>
    </group>
  );
}
