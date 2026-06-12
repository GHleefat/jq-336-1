import { X, Package, MapPin, Coins, ChevronRight } from "lucide-react";
import { useGameStore } from "@/game/state";

export function MissionPanel() {
  const missions = useGameStore((state) => state.missions);
  const islands = useGameStore((state) => state.islands);
  const currentMission = useGameStore((state) => state.currentMission);
  const showMissionPanel = useGameStore((state) => state.showMissionPanel);
  const toggleMissionPanel = useGameStore((state) => state.toggleMissionPanel);
  const acceptMission = useGameStore((state) => state.acceptMission);

  const getIslandName = (id: number) => {
    return islands.find((i) => i.id === id)?.name || "未知";
  };

  if (!showMissionPanel) return null;

  return (
    <div className="absolute top-4 right-4 z-20 w-80">
      <div className="bg-gradient-to-b from-stone-800/95 to-stone-900/95 backdrop-blur-md rounded-xl border-2 border-amber-700/50 shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-amber-900 to-amber-800 px-4 py-3 flex items-center justify-between border-b border-amber-600/30">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-amber-300" />
            <h2
              className="text-amber-100 font-bold text-lg"
              style={{ fontFamily: "Georgia, serif" }}
            >
              货物任务
            </h2>
          </div>
          <button
            onClick={toggleMissionPanel}
            className="p-1 rounded hover:bg-amber-700/50 transition-colors"
          >
            <X className="w-5 h-5 text-amber-300" />
          </button>
        </div>

        {currentMission && (
          <div className="bg-emerald-900/30 border-b border-emerald-700/30 p-3">
            <div className="text-emerald-300 text-xs font-medium uppercase tracking-wider mb-2">
              当前任务
            </div>
            <div className="flex items-center gap-2 text-emerald-100 text-sm">
              <span>{getIslandName(currentMission.fromIslandId)}</span>
              <ChevronRight className="w-4 h-4" />
              <span>{getIslandName(currentMission.toIslandId)}</span>
            </div>
            <div className="flex items-center gap-1 mt-1">
              <Coins className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-300 font-bold">
                {currentMission.reward}
              </span>
            </div>
          </div>
        )}

        <div className="max-h-96 overflow-y-auto">
          {missions
            .filter((m) => !currentMission || m.id !== currentMission.id)
            .map((mission) => (
              <div
                key={mission.id}
                className="p-3 border-b border-stone-700/50 last:border-b-0 hover:bg-stone-700/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    <span className="text-amber-100 text-sm font-medium">
                      {getIslandName(mission.fromIslandId)} →{" "}
                      {getIslandName(mission.toIslandId)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-stone-400">
                    <span>{mission.cargoType}</span>
                    <span>{mission.distance}m</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Coins className="w-4 h-4 text-yellow-400" />
                    <span className="text-yellow-300 font-bold">
                      {mission.reward}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => acceptMission(mission.id)}
                  disabled={!!currentMission}
                  className="mt-2 w-full py-2 bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 disabled:from-stone-600 disabled:to-stone-600 disabled:cursor-not-allowed text-amber-100 text-sm font-medium rounded-lg transition-all shadow-md hover:shadow-lg"
                >
                  接受任务
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
