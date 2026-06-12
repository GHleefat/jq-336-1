import { useRef, useEffect, useCallback } from "react";
import * as THREE from "three";
import { useGameStore } from "@/game/state";
import { GAME_CONFIG } from "@/game/config";

interface Controls {
  throttle: number;
  rudder: number;
  elevator: number;
}

export function useAirshipControls() {
  const controls = useRef<Controls>({
    throttle: 0,
    rudder: 0,
    elevator: 0,
  });

  const keys = useRef<Set<string>>(new Set());

  const updateAirship = useGameStore((state) => state.updateAirship);
  const wind = useGameStore((state) => state.wind);
  const gamePhase = useGameStore((state) => state.gamePhase);

  const velocityRef = useRef(new THREE.Vector3(0, 0, 0));
  const angularVelocityRef = useRef(new THREE.Vector3(0, 0, 0));
  const positionRef = useRef(new THREE.Vector3(0, 150, 0));
  const rotationRef = useRef(new THREE.Euler(0, 0, 0));

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    keys.current.add(e.code);
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    keys.current.delete(e.code);
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  const updateControls = useCallback(() => {
    const { AIRSHIP } = GAME_CONFIG;

    controls.current.throttle = 0;
    controls.current.rudder = 0;
    controls.current.elevator = 0;

    if (keys.current.has("KeyW") || keys.current.has("ArrowUp")) {
      controls.current.throttle = 1;
    }
    if (keys.current.has("KeyS") || keys.current.has("ArrowDown")) {
      controls.current.throttle = -0.5;
    }
    if (keys.current.has("KeyA") || keys.current.has("ArrowLeft")) {
      controls.current.rudder = 1;
    }
    if (keys.current.has("KeyD") || keys.current.has("ArrowRight")) {
      controls.current.rudder = -1;
    }
    if (keys.current.has("KeyQ") || keys.current.has("PageUp")) {
      controls.current.elevator = 1;
    }
    if (keys.current.has("KeyE") || keys.current.has("PageDown")) {
      controls.current.elevator = -1;
    }
  }, []);

  const updatePhysics = useCallback(
    (delta: number) => {
      if (gamePhase !== "playing") return;

      const { AIRSHIP, WORLD } = GAME_CONFIG;
      const {
        MAX_THRUST,
        RUDDER_EFFECTIVENESS,
        ELEVATOR_EFFECTIVENESS,
        DRAG_COEFFICIENT,
        ANGULAR_DRAG,
        MAX_SPEED,
      } = AIRSHIP;

      updateControls();

      const thrustForce = controls.current.throttle * MAX_THRUST;

      const forward = new THREE.Vector3(0, 0, -1);
      forward.applyEuler(rotationRef.current);

      const thrust = forward.clone().multiplyScalar(thrustForce);

      const windForce = new THREE.Vector3(
        wind.direction.x * wind.strength * 0.5,
        Math.sin(Date.now() * 0.001) * 2 + wind.strength * 0.1,
        wind.direction.y * wind.strength * 0.5,
      );

      const drag = velocityRef.current
        .clone()
        .multiplyScalar(-DRAG_COEFFICIENT);

      const buoyancy = new THREE.Vector3(0, 5, 0);

      const totalForce = new THREE.Vector3()
        .add(thrust)
        .add(windForce)
        .add(drag)
        .add(buoyancy);

      velocityRef.current.add(totalForce.multiplyScalar(delta));

      if (velocityRef.current.length() > MAX_SPEED) {
        velocityRef.current.normalize().multiplyScalar(MAX_SPEED);
      }

      const yawTorque =
        controls.current.rudder *
        RUDDER_EFFECTIVENESS *
        velocityRef.current.length() *
        0.02;
      const pitchTorque =
        controls.current.elevator *
        ELEVATOR_EFFECTIVENESS *
        velocityRef.current.length() *
        0.015;

      angularVelocityRef.current.y += yawTorque * delta;
      angularVelocityRef.current.x += pitchTorque * delta;

      angularVelocityRef.current.multiplyScalar(ANGULAR_DRAG);

      rotationRef.current.y += angularVelocityRef.current.y * delta;
      rotationRef.current.x += angularVelocityRef.current.x * delta;

      rotationRef.current.x = Math.max(
        -0.5,
        Math.min(0.5, rotationRef.current.x),
      );

      positionRef.current.add(
        velocityRef.current.clone().multiplyScalar(delta),
      );

      positionRef.current.y = Math.max(
        WORLD.MIN_HEIGHT,
        Math.min(WORLD.MAX_HEIGHT, positionRef.current.y),
      );

      const boundary = WORLD.BOUNDARY;
      positionRef.current.x = Math.max(
        -boundary,
        Math.min(boundary, positionRef.current.x),
      );
      positionRef.current.z = Math.max(
        -boundary,
        Math.min(boundary, positionRef.current.z),
      );

      updateAirship({
        position: {
          x: positionRef.current.x,
          y: positionRef.current.y,
          z: positionRef.current.z,
        },
        velocity: {
          x: velocityRef.current.x,
          y: velocityRef.current.y,
          z: velocityRef.current.z,
        },
        rotation: {
          x: rotationRef.current.x,
          y: rotationRef.current.y,
          z: rotationRef.current.z,
        },
        angularVelocity: {
          x: angularVelocityRef.current.x,
          y: angularVelocityRef.current.y,
          z: angularVelocityRef.current.z,
        },
      });
    },
    [gamePhase, wind, updateControls, updateAirship],
  );

  return {
    controls,
    positionRef,
    rotationRef,
    velocityRef,
    updatePhysics,
  };
}
