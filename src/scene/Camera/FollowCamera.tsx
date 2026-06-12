import { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GAME_CONFIG } from "@/game/config";

interface FollowCameraProps {
  targetPosition: THREE.Vector3;
  targetRotation: THREE.Euler;
}

export function FollowCamera({
  targetPosition,
  targetRotation,
}: FollowCameraProps) {
  const { camera } = useThree();
  const targetCamPos = useRef(new THREE.Vector3(0, 15, 40));
  const lookAtTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const { FOLLOW_DISTANCE, FOLLOW_HEIGHT, FOLLOW_SMOOTHING, LOOK_AHEAD } =
      GAME_CONFIG.CAMERA;

    const forward = new THREE.Vector3(0, 0, 1);
    forward.applyEuler(targetRotation);

    const desiredPos = new THREE.Vector3(
      targetPosition.x + forward.x * FOLLOW_DISTANCE,
      targetPosition.y + FOLLOW_HEIGHT,
      targetPosition.z + forward.z * FOLLOW_DISTANCE,
    );

    targetCamPos.current.lerp(desiredPos, FOLLOW_SMOOTHING);

    const lookAheadPoint = new THREE.Vector3(
      targetPosition.x - forward.x * LOOK_AHEAD,
      targetPosition.y,
      targetPosition.z - forward.z * LOOK_AHEAD,
    );

    lookAtTarget.current.lerp(lookAheadPoint, FOLLOW_SMOOTHING);

    camera.position.copy(targetCamPos.current);
    camera.lookAt(lookAtTarget.current);
  });

  return null;
}
