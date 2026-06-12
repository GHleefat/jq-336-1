import * as THREE from "three";

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface Vector2 {
  x: number;
  y: number;
}

export interface AirshipState {
  position: Vector3;
  velocity: Vector3;
  rotation: {
    x: number;
    y: number;
    z: number;
  };
  angularVelocity: {
    x: number;
    y: number;
    z: number;
  };
}

export interface IslandData {
  id: number;
  name: string;
  position: Vector3;
  radius: number;
  height: number;
  color: string;
}

export interface Mission {
  id: number;
  fromIslandId: number;
  toIslandId: number;
  cargoType: string;
  reward: number;
  distance: number;
}

export type GamePhase = "menu" | "playing" | "paused";

export type MissionStatus = "available" | "accepted" | "loaded" | "completed";

export interface Cargo {
  type: string;
  weight: number;
}

export interface WindState {
  direction: Vector2;
  strength: number;
}
