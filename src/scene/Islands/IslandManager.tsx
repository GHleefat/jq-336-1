import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FloatingIsland } from "./FloatingIsland";
import { useGameStore } from "@/game/state";
import { GAME_CONFIG } from "@/game/config";

interface IslandManagerProps {
  airshipPosition: THREE.Vector3;
}

export function IslandManager({ airshipPosition }: IslandManagerProps) {
  const islands = useGameStore((state) => state.islands);
  const currentMission = useGameStore((state) => state.currentMission);
  const hasCargo = useGameStore((state) => state.hasCargo);
  const setNearestIsland = useGameStore((state) => state.setNearestIsland);
  const loadCargo = useGameStore((state) => state.loadCargo);
  const unloadCargo = useGameStore((state) => state.unloadCargo);

  const canInteractRef = useRef(true);

  useFrame(() => {
    let nearestId: number | null = null;
    let nearestDist = Infinity;

    for (const island of islands) {
      const dx = airshipPosition.x - island.position.x;
      const dy = airshipPosition.y - island.position.y - island.height;
      const dz = airshipPosition.z - island.position.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (dist < GAME_CONFIG.ISLANDS.DOCK_RADIUS && dist < nearestDist) {
        nearestDist = dist;
        nearestId = island.id;
      }
    }

    setNearestIsland(nearestId);

    if (nearestId !== null && currentMission && canInteractRef.current) {
      if (nearestId === currentMission.fromIslandId && !hasCargo) {
        canInteractRef.current = false;
        loadCargo();
        setTimeout(() => {
          canInteractRef.current = true;
        }, 2000);
      } else if (nearestId === currentMission.toIslandId && hasCargo) {
        canInteractRef.current = false;
        unloadCargo();
        setTimeout(() => {
          canInteractRef.current = true;
        }, 2000);
      }
    }
  });

  return (
    <group>
      {islands.map((island) => (
        <FloatingIsland
          key={island.id}
          island={island}
          isDestination={currentMission?.toIslandId === island.id}
          isOrigin={currentMission?.fromIslandId === island.id}
          hasCargo={hasCargo}
        />
      ))}
    </group>
  );
}
