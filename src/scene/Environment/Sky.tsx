import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Sky, Stars } from "@react-three/drei";

export function Environment() {
  const sunPosition = useMemo(
    () => [100, 80, 50] as [number, number, number],
    [],
  );

  return (
    <>
      <ambientLight intensity={0.4} />

      <directionalLight
        position={sunPosition}
        intensity={1.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={500}
        shadow-camera-left={-300}
        shadow-camera-right={300}
        shadow-camera-top={300}
        shadow-camera-bottom={-300}
      >
        <orthographicCamera
          attach="shadow-camera"
          args={[-300, 300, 300, -300, 0.5, 500]}
        />
      </directionalLight>

      <hemisphereLight color="#87CEEB" groundColor="#C2B280" intensity={0.6} />

      <Sky
        distance={450000}
        sunPosition={sunPosition}
        inclination={0.5}
        azimuth={0.25}
        turbidity={8}
        rayleigh={2}
        mieCoefficient={0.005}
        mieDirectionalG={0.8}
      />

      <fog attach="fog" args={["#B0E0E6", 200, 800]} />
    </>
  );
}
