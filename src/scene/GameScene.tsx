import { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { Airship } from "@/scene/Airship/Airship";
import { IslandManager } from "@/scene/Islands/IslandManager";
import { CloudLayer } from "@/scene/Clouds/CloudLayer";
import { Environment } from "@/scene/Environment/Sky";
import { WindField } from "@/scene/Wind/WindField";
import { FollowCamera } from "@/scene/Camera/FollowCamera";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

export function GameScene() {
  const airshipPosRef = useRef(new THREE.Vector3(0, 150, 0));
  const airshipRotRef = useRef(new THREE.Euler(0, 0, 0));

  const handlePositionUpdate = (pos: THREE.Vector3, rot: THREE.Euler) => {
    airshipPosRef.current.copy(pos);
    airshipRotRef.current.copy(rot);
  };

  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: [0, 165, 50], fov: 60, near: 0.1, far: 2000 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <Environment />
        <WindField />

        <Airship onPositionUpdate={handlePositionUpdate} />

        <IslandManager airshipPosition={airshipPosRef.current} />

        <CloudLayer count={20} height={80} spread={400} />
        <CloudLayer count={15} height={250} spread={500} />
        <CloudLayer count={10} height={350} spread={600} />

        <FollowCamera
          targetPosition={airshipPosRef.current}
          targetRotation={airshipRotRef.current}
        />

        <EffectComposer>
          <Bloom
            intensity={0.4}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
          <Vignette offset={0.5} darkness={0.4} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
