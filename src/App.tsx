import { useGameStore } from "@/game/state";
import { GameScene } from "@/scene/GameScene";
import { MainMenu } from "@/components/Menu/MainMenu";
import { CoinDisplay } from "@/components/HUD/CoinDisplay";
import { Gauges } from "@/components/HUD/Gauges";
import { MissionPanel } from "@/components/HUD/MissionPanel";
import { MissionInfo } from "@/components/HUD/MissionInfo";
import { ControlsHint } from "@/components/HUD/ControlsHint";

export default function App() {
  const gamePhase = useGameStore((state) => state.gamePhase);

  return (
    <div className="w-screen h-screen overflow-hidden bg-sky-900">
      <GameScene />

      {gamePhase === "playing" && (
        <>
          <CoinDisplay />
          <MissionInfo />
          <MissionPanel />
          <Gauges />
          <ControlsHint />
        </>
      )}

      {gamePhase === "menu" && <MainMenu />}
    </div>
  );
}
