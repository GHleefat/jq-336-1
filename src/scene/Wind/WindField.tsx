import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGameStore } from "@/game/state";
import { GAME_CONFIG } from "@/game/config";

export function WindField() {
  const updateWind = useGameStore((state) => state.updateWind);
  const windRef = useRef({
    direction: { x: 1, y: 0 },
    strength: 5,
    targetDirection: { x: 1, y: 0 },
    targetStrength: 5,
    time: 0,
  });

  const changeWindTarget = () => {
    const angle = Math.random() * Math.PI * 2;
    windRef.current.targetDirection = {
      x: Math.cos(angle),
      y: Math.sin(angle),
    };

    const { MIN_STRENGTH, MAX_STRENGTH } = GAME_CONFIG.WIND;
    windRef.current.targetStrength =
      MIN_STRENGTH + Math.random() * (MAX_STRENGTH - MIN_STRENGTH);
  };

  useEffect(() => {
    changeWindTarget();
    const interval = setInterval(
      changeWindTarget,
      10000 + Math.random() * 5000,
    );
    return () => clearInterval(interval);
  }, []);

  useFrame((_, delta) => {
    const wind = windRef.current;
    const { CHANGE_SPEED } = GAME_CONFIG.WIND;

    const dx = wind.targetDirection.x - wind.direction.x;
    const dy = wind.targetDirection.y - wind.direction.y;
    wind.direction.x += dx * CHANGE_SPEED * delta;
    wind.direction.y += dy * CHANGE_SPEED * delta;

    const len = Math.sqrt(wind.direction.x ** 2 + wind.direction.y ** 2);
    wind.direction.x /= len;
    wind.direction.y /= len;

    const ds = wind.targetStrength - wind.strength;
    wind.strength += ds * CHANGE_SPEED * delta;

    wind.time += delta;
    const gustFactor = Math.sin(wind.time * 0.5) * 0.2 + 1;

    if (Math.random() < GAME_CONFIG.WIND.GUST_CHANCE * delta) {
      wind.strength *= GAME_CONFIG.WIND.GUST_MULTIPLIER;
      setTimeout(() => {
        wind.strength /= GAME_CONFIG.WIND.GUST_MULTIPLIER;
      }, 2000);
    }

    updateWind({
      direction: { ...wind.direction },
      strength: wind.strength * gustFactor,
    });
  });

  return null;
}
