import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { AirshipModel } from "./AirshipModel";
import { useAirshipControls } from "./useAirshipControls";

interface AirshipProps {
  onPositionUpdate?: (position: THREE.Vector3, rotation: THREE.Euler) => void;
}

export function Airship({ onPositionUpdate }: AirshipProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { controls, positionRef, rotationRef, updatePhysics } =
    useAirshipControls();

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    updatePhysics(clampedDelta);

    if (groupRef.current) {
      groupRef.current.position.copy(positionRef.current);
      groupRef.current.rotation.copy(rotationRef.current);
    }

    if (onPositionUpdate) {
      onPositionUpdate(positionRef.current, rotationRef.current);
    }
  });

  return (
    <group ref={groupRef}>
      <AirshipModel
        throttle={controls.current.throttle}
        rudder={controls.current.rudder}
        elevator={controls.current.elevator}
      />
    </group>
  );
}
